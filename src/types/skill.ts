/**
 * 技能数据类型定义
 */
export interface Skill {
  id: string;
  label: string;
  shortDesc: string;
  fullDesc: string;
  tools: string[];
  image: string;
  proficiency?: number;
  icon?: string;
}

/** 技能分类 */
export type SkillCategory = 'design' | 'development' | 'tool' | 'soft';
