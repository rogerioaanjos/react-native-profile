// src/components/SkillItem.tsx
import React from 'react';
import styled from 'styled-components/native';
import { theme } from '../theme/theme';

type SkillItemProps = {
  skill: string;
  level: number; // 1 a 5
};

type FillProps = {
  level: number;
};

const Container = styled.View({
  marginBottom: 16,
});

const Label = styled.Text({
  color: theme.colors.text,
  marginBottom: 4,
  fontSize: 16,
});

const Bar = styled.View({
  backgroundColor: '#30363d',
  borderRadius: 8,
  height: 8,
  overflow: 'hidden',
});

const Fill = styled.View<FillProps>((props: FillProps) => ({
  backgroundColor: theme.colors.primary,
  width: `${(props.level / 5) * 100}%`,
  height: '100%',
}));

const SkillItem: React.FC<SkillItemProps> = ({ skill, level }) => {
  return (
    <Container>
      <Label>{skill}</Label>
      <Bar>
        <Fill level={level} />
      </Bar>
    </Container>
  );
};

export default SkillItem;
