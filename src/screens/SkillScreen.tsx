// src/screens/SkillScreen.tsx
import React from 'react';
import { ScrollView, Text } from 'react-native';
import SkillCategory from '../components/SkillCategory';
import { styles } from './SkillScreen.styles';

type Skill = {
  name: string;
  level: number; // 1 a 5
};

type SkillCategoryType = {
  category: string;
  skills: Skill[];
};

// Hard skills e Soft skills
const skillCategories: SkillCategoryType[] = [
  {
    category: 'Programação',
    skills: [
      { name: 'Delphi', level: 5 },
      { name: 'C#', level: 4 },
      { name: 'Node.js', level: 3 },
      { name: 'TypeScript', level: 3 },
    ],
  },
  {
    category: 'Banco de Dados',
    skills: [
      { name: 'SQL Server', level: 5 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'MySQL', level: 3 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 3 },
      { name: 'React Native', level: 3 },
      { name: 'HTML/CSS', level: 4 },
    ],
  },
  {
    category: 'Ferramentas',
    skills: [
      { name: 'Git', level: 4 },
      { name: 'Docker', level: 3 },
    ],
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Comunicação', level: 5 },
      { name: 'Trabalho em equipe', level: 5 },
      { name: 'Liderança', level: 4 },
      { name: 'Resiliência', level: 4 },
      { name: 'Organização', level: 4 },
    ],
  },
];

export default function SkillScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Minhas Skills</Text>
      {skillCategories.map((category) => (
        <SkillCategory
          key={category.category}
          category={category.category}
          skills={category.skills}
        />
      ))}
    </ScrollView>
  );
}
