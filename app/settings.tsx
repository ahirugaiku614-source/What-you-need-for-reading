import { FONT_SIZES, useFontSize } from '@/context/FontSizeContext';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  // Contextから、現在のサイズと、サイズを変更する関数を呼び出す
  const { fontSizeKey, fontSize, changeFontSize } = useFontSize();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontSize: fontSize.title }]}>
          文字サイズの設定
        </Text>
        <Text style={[styles.description, { fontSize: fontSize.body }]}>
          アプリ内で表示される、読み取った文字や意味の大きさを変更できます。
        </Text>

        {/* サイズ選択のボタン一覧 */}
        <View style={styles.buttonContainer}>
          {(Object.keys(FONT_SIZES) as Array<keyof typeof FONT_SIZES>).map((key) => {
            const isSelected = fontSizeKey === key;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.sizeButton,
                  isSelected && styles.selectedButton
                ]}
                onPress={() => changeFontSize(key)}
              >
                <Text style={[
                  styles.buttonText,
                  isSelected && styles.selectedButtonText
                ]}>
                  {FONT_SIZES[key].label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* プレビューエリア（サイズが変わるのを目で確認できる場所） */}
      <View style={styles.previewSection}>
        <Text style={styles.previewLabel}>表示プレビュー</Text>
        <View style={styles.previewBox}>
          <Text style={[styles.previewTitle, { fontSize: fontSize.title }]}>
            吾輩は猫である
          </Text>
          <Text style={[styles.previewBody, { fontSize: fontSize.body }]}>
            名前はまだ無い。どこで生れたかとんと見当がつかぬ。何でも薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4EB', 
  },
  section: {
    padding: 20,
    backgroundColor: '#ffffff',
    margin: 15,
    borderRadius: 12,
    // 軽い影をつけて上品に
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#1A365D', 
    marginBottom: 10,
  },
  description: {
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sizeButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedButton: {
    backgroundColor: '#1A365D', 
    borderColor: '#1A365D',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  selectedButtonText: {
    color: '#ffffff',
  },
  previewSection: {
    paddingHorizontal: 20,
  },
  previewLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
    paddingLeft: 5,
  },
  previewBox: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  previewTitle: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  previewBody: {
    color: '#555',
    lineHeight: 24,
  },
});