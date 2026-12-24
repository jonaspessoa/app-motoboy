import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ElementRef, Ref } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../../theme/tokens';

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  icon: string;
  ref?: Ref<ElementRef<typeof Pressable>>;
};

/** Botão da tab bar no espírito do componente Tab bar do Figma. */
function TabButton({ icon, children, isFocused, ref, ...props }: TabButtonProps) {
  return (
    <Pressable {...props} ref={ref} style={styles.tabButton}>
      <View style={[styles.iconWrap, isFocused && styles.iconWrapActive]}>
        <Text style={[styles.icon, { color: isFocused ? colors.radar : colors.steel }]}>
          {icon}
        </Text>
      </View>
      <Text style={[styles.label, { color: isFocused ? colors.cloud : colors.steel }]}>
        {children}
      </Text>
    </Pressable>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs style={{ flex: 1, backgroundColor: colors.night }}>
      <TabSlot />
      <TabList
        style={[
          styles.tabList,
          { paddingBottom: Math.max(insets.bottom, 10) },
        ]}>
        <TabTrigger name="inicio" href="/inicio" asChild>
          <TabButton icon="◎">Início</TabButton>
        </TabTrigger>
        <TabTrigger name="perfil" href="/perfil" asChild>
          <TabButton icon="◉">Perfil</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    backgroundColor: colors.carbon,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
    paddingHorizontal: 24,
  },
  tabButton: { flex: 1, alignItems: 'center', gap: 3 },
  iconWrap: {
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 3,
  },
  iconWrapActive: { backgroundColor: colors.greenTint },
  icon: { fontSize: 20, lineHeight: 24 },
  label: { fontFamily: fonts.bodySemi, fontSize: 12 },
});
