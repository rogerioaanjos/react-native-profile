// src/components/SkillCategory.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SkillItemStars from './SkillItemStars';

type Skill = {
  name: string;
  level: number;
};

type Props = {
  category: string;
  skills: Skill[];
};

export default function SkillCategory({ category, skills }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{category}</Text>
      {skills.map((skill) => (
        <View key={skill.name} style={styles.skillContainer}>
          <Text style={styles.skillName}>{skill.name}</Text>
          <SkillItemStars level={skill.level} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111',
  },
  skillContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 16,
  },
});
