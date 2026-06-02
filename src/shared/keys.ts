import type { InjectionKey, Ref } from 'vue';

export interface DropdownContext {
  isOpen: Ref<boolean>;
  toggle: () => void;
}

export const DROPDOWN_KEY = Symbol('dropdown-context') as InjectionKey<DropdownContext>;