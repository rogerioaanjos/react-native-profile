// src/screens/MainScreen.tsx
import React from 'react';
import { View, Text, ScrollView, Linking } from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from '../navigation/AppNavigator';
import Avatar from '../components/Avatar';
import LinkButton from '../components/LinkButton';
import { styles } from './MainScreen.styles';

type Props = BottomTabScreenProps<RootTabParamList, 'Main'>;

export default function MainScreen({ navigation }: Props) {
  const links = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rogerioaanjos/' },
    { label: 'GitHub', url: 'https://github.com/rogerioaanjos' },
  ];

  const handleLinkPress = (url: string) => {
    Linking.openURL(url).catch(err => console.error('Erro ao abrir link:', err));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Avatar source={{ uri: 'https://github.com/rogerioaanjos.png' }} size={140} />

      <Text style={styles.name}>Rogério Andrade</Text>

      <View style={styles.linksContainer}>
        {links.map(link => (
          <LinkButton
            key={link.label}
            label={link.label}
            onPress={() => handleLinkPress(link.url)}
          />
        ))}
      </View>
    </ScrollView>
  );
}
