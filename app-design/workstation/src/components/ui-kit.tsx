import {
  Box,
  Card,
  Divider,
  Group,
  Text,
  ThemeIcon,
  Title,
  type MantineColor,
  type TextProps,
} from "@mantine/core";

export const TOKEN = {
  pageMaxWidth: 1320,
  pageGap: "lg" as const,
  sectionGap: "md" as const,
  cardInnerGap: "md" as const,
  cardChromePadding: "lg" as const,
} as const;

/** UPPERCASE 10px label used for KPI/audit row titles */
export function UiLabel({
  children,
  ...rest
}: { children: React.ReactNode } & TextProps) {
  return (
    <Text
      size="10px"
      fw={700}
      c="dimmed"
      tt="uppercase"
      style={{ letterSpacing: "0.06em" }}
      {...rest}
    >
      {children}
    </Text>
  );
}

/** Reusable KPI card — same layout, padding, type scale everywhere */
export function KpiCard({
  label,
  value,
  hint,
  icon,
  color = "clinical",
  footer,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon: React.ReactNode;
  color?: MantineColor;
  footer?: React.ReactNode;
}) {
  return (
    <Card>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Box>
          <UiLabel>{label}</UiLabel>
          <Title order={2} mt={6} lh={1.15}>
            {value}
          </Title>
          {hint && (
            <Text size="xs" c="dimmed" mt={4}>
              {hint}
            </Text>
          )}
        </Box>
        <ThemeIcon variant="light" color={color} size={36}>
          {icon}
        </ThemeIcon>
      </Group>
      {footer && (
        <>
          <Divider my="sm" />
          {footer}
        </>
      )}
    </Card>
  );
}

/** Card that has its own header strip + body — for tables/lists.
 *  Internally uses padding={0} and adds a header band with consistent padding. */
export function SectionCard({
  title,
  description,
  action,
  icon,
  iconColor = "clinical",
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  iconColor?: MantineColor;
  children: React.ReactNode;
}) {
  return (
    <Card padding={0}>
      <Group
        justify="space-between"
        align="flex-start"
        wrap="nowrap"
        px={TOKEN.cardChromePadding}
        py="md"
      >
        <Box>
          <Group gap={8} mb={description ? 2 : 0}>
            {icon && (
              <ThemeIcon variant="light" color={iconColor} size="sm">
                {icon}
              </ThemeIcon>
            )}
            <Title order={4} size="h4">
              {title}
            </Title>
          </Group>
          {description && (
            <Text size="xs" c="dimmed">
              {description}
            </Text>
          )}
        </Box>
        {action}
      </Group>
      <Divider />
      {children}
    </Card>
  );
}
