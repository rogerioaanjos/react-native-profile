// src/components/Avatar.tsx
import React from 'react';
import styled from 'styled-components/native';
import { ImageSourcePropType } from 'react-native';

type AvatarProps = {
  source: ImageSourcePropType;
  size?: number;
};

type ImageProps = {
  size: number;
};

const Image = styled.Image<ImageProps>((props: ImageProps) => ({
  width: props.size,
  height: props.size,
  borderRadius: props.size / 2,
  marginBottom: 16,
}));


const Avatar: React.FC<AvatarProps> = ({ source, size = 120 }) => {
  return <Image source={source} size={size} />;
};

export default Avatar;
