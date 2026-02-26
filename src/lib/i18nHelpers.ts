import i18n from 'i18next';
import { Product, Category } from './supabase';

type Localizable = { name: string; name_es: string; description: string; description_es: string };

export function localName(item: Localizable): string {
  return i18n.language === 'es' ? (item.name_es || item.name) : item.name;
}

export function localDesc(item: Localizable): string {
  return i18n.language === 'es' ? (item.description_es || item.description) : item.description;
}
