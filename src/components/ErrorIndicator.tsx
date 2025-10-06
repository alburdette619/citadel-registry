import { useAssets } from 'expo-asset';
import { Button, Image, StyleSheet, Text, View } from 'react-native';
import { rickAndMortyPalette } from '../constants/colors';
import { typographyStyles } from '../styles/typography';

interface ErrorIndicatorProps {
  onRetry?: () => void;
}

export const ErrorIndicator = ({ onRetry }: ErrorIndicatorProps) => {
  const [errorImage] = useAssets(require('../../assets/pickle-rick.png'));

  return (
    <View style={styles.container} testID="error-indicator">
      {!!errorImage && errorImage.length > 0 && (
        <Image
          source={{ uri: errorImage[0].uri }}
          resizeMode="contain"
          style={styles.errorImage}
        />
      )}
      <Text style={styles.errorMessage}>
        &quot;Okay, I may have f-ed up here.&quot; - Rick Sanchez
      </Text>
      {!!onRetry && (
        <Button
          color={rickAndMortyPalette.portalGreen}
          title="Retry"
          onPress={onRetry}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: 'center', alignItems: 'center', padding: 16 },
  errorImage: { width: 200, height: 200 },
  errorMessage: {
    ...typographyStyles.secondary,
    marginBottom: 4,
    marginTop: 24,
    textAlign: 'center',
  },
});
