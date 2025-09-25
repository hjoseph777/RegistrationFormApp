import React, { Children } from 'react';
import { View, Text, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, children, ...otherProps }: ThemedViewProps & { children?: React.ReactNode }) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  // Normalize children: wrap any raw text/number nodes in <Text> to satisfy react-native-web
  const normalizedChildren = Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return <Text>{child}</Text>;
    }
    return child as React.ReactNode;
  });

  return (
    <View style={[{ backgroundColor }, style]} {...otherProps}>
      {normalizedChildren}
    </View>
  );
}
