import type { Component } from 'svelte';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface DeviceItem {
  name: string;
  description: string;
  icon: Component;
  href?: string;
}

export interface ExploreItem {
  title: string;
  href: string;
  summary: string;
  cta: string;
  icon: Component;
  span: 'wide' | 'narrow' | 'half';
  surface: 'primary' | 'secondary' | 'tertiary' | 'surface';
  preview?: string;
}

export interface InterestItem {
  label: string;
  icon: Component;
  href?: string;
}

export interface SpecItem {
  label: string;
  value: string;
  icon: Component;
}

export interface SetupApp {
  name: string;
  category: string;
  description: string;
  icon: Component;
  image?: string;
  imageSrcset?: string;
  imageKind?: 'banner' | 'icon';
  stageColor?: string;
  url?: string;
}

export type ProjectCategory = 'All' | 'Web' | 'Android';

export interface Project {
  name: string;
  tag: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  stack: string;
  url: string;
}

export interface StackGroup {
  title: string;
  items: readonly string[];
}

export interface WritingPost {
  title: string;
  description: string;
  link: string;
  formattedDate: string;
  publishedAt?: string;
  categories: string[];
  image?: string;
}
