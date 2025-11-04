import { useState, useEffect } from 'react';

/**
 * 키보드 단축키 훅
 */
export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  options: {
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    enabled?: boolean;
  } = {}
) {
  const { ctrl = false, shift = false, alt = false, enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const ctrl_match = ctrl ? e.ctrlKey || e.metaKey : !e.ctrlKey && !e.metaKey;
      const shift_match = shift ? e.shiftKey : !e.shiftKey;
      const alt_match = alt ? e.altKey : !e.altKey;

      if (e.key.toLowerCase() === key.toLowerCase() && ctrl_match && shift_match && alt_match) {
        e.preventDefault();
        callback();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, callback, ctrl, shift, alt, enabled]);
}

/**
 * 여러 키보드 단축키를 한번에 등록하는 훅
 */
export function useKeyboardShortcuts(
  shortcuts: Array<{
    key: string;
    callback: () => void;
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
  }>,
  enabled: boolean = true
) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const { key, callback, ctrl = false, shift = false, alt = false } = shortcut;
        
        const ctrl_match = ctrl ? e.ctrlKey || e.metaKey : !e.ctrlKey && !e.metaKey;
        const shift_match = shift ? e.shiftKey : !e.shiftKey;
        const alt_match = alt ? e.altKey : !e.altKey;

        if (
          e.key.toLowerCase() === key.toLowerCase() &&
          ctrl_match &&
          shift_match &&
          alt_match
        ) {
          e.preventDefault();
          callback();
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
}

