import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

//文字サイズの定義（小・中・大・特大）
export const FONT_SIZES = {
  small: { label: '小', title: 14, body: 12,labe:10 },
  medium: { label: '中', title: 18, body: 16,labe:14 }, // デフォルト
  large: { label: '大', title: 24, body: 20 ,labe:16},
 
};

type FontSizeKey = keyof typeof FONT_SIZES;

interface FontSizeContextType {
  fontSizeKey: FontSizeKey;
  fontSize: typeof FONT_SIZES['medium'];
  changeFontSize: (size: FontSizeKey) => Promise<void>;
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);


export function FontSizeProvider({ children }: { children: React.ReactNode }) {
  const [fontSizeKey, setFontSizeKey] = useState<FontSizeKey>('medium');

  // アプリ起動時に、スマホに保存されている文字サイズを読み込む
  useEffect(() => {
    const loadFontSize = async () => {
      try {
        const savedSize = await AsyncStorage.getItem('@user_font_size');
        if (savedSize && savedSize in FONT_SIZES) {
          setFontSizeKey(savedSize as FontSizeKey);
        }
      } catch (e) {
        console.error('文字サイズの読み込みに失敗しました', e);
      }
    };
    loadFontSize();
  }, []);

  // 文字サイズを変更して、スマホに保存する関数
  const changeFontSize = async (size: FontSizeKey) => {
    try {
      setFontSizeKey(size);
      await AsyncStorage.setItem('@user_font_size', size);
    } catch (e) {
      console.error('文字サイズの保存に失敗しました', e);
    }
  };

  return (
    <FontSizeContext.Provider 
      value={{ 
        fontSizeKey, 
        fontSize: FONT_SIZES[fontSizeKey], 
        changeFontSize 
      }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

// 他の画面から簡単に文字サイズを呼び出すためのカスタムHook
export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error('useFontSize は FontSizeProvider の中で使用する必要があります');
  }
  return context;
}