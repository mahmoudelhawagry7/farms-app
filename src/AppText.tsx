import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';

/** Text that defaults to Arabic reading direction and right alignment. Pass style to override (e.g. textAlign: 'center'). */
export function Text({ style, ...rest }: TextProps) {
  return <RNText {...rest} style={[base.t, style]} />;
}

const base = StyleSheet.create({
  t: { textAlign: 'right', writingDirection: 'rtl' },
});
