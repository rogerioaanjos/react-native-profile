// src/components/SocialLink.tsx
import React from 'react';
import styled from 'styled-components/native';
import { Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  url: string;
};

const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`;

const Text = styled.Text`
  color: ${theme.colors.primary};
  font-size: 16px;
  margin-left: 8px;
`;

export default function SocialLink({ icon, label, url }: Props) {
  return (
    <Container onPress={() => Linking.openURL(url)}>
      <Ionicons name={icon} size={22} color={theme.colors.primary} />
      <Text>{label}</Text>
    </Container>
  );
}
