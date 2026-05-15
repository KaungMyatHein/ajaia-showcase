"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Burger,
  Box,
  Divider,
  Group,
  NavLink,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
  Tooltip,
  rem,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconActivity,
  IconBell,
  IconBook2,
  IconLanguage,
  IconLayoutDashboard,
  IconLock,
  IconMessages,
  IconSearch,
  IconSettings,
  IconShieldLock,
} from "@tabler/icons-react";

const nav = [
  { href: "/", label: "Dashboard", icon: IconLayoutDashboard },
  { href: "/sessions", label: "Sessions", icon: IconMessages },
  { href: "/phrasebook", label: "Phrasebook", icon: IconBook2 },
  { href: "/settings", label: "Settings", icon: IconSettings },
];

export function WorkstationShell({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const pathname = usePathname();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 260,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="lg"
      styles={{
        main: {
          background:
            "light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-8))",
        },
      }}
    >
      <AppShell.Header
        withBorder
        styles={{
          header: {
            background:
              "light-dark(var(--mantine-color-white), var(--mantine-color-dark-7))",
          },
        }}
      >
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm">
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Group gap="xs">
              <Badge
                size="md"
                radius="sm"
                variant="light"
                color="clinical"
                leftSection={<IconLock size={11} />}
              >
                Encrypted session
              </Badge>
              <Badge
                size="md"
                radius="sm"
                variant="light"
                color="trust"
                leftSection={<IconShieldLock size={11} />}
                visibleFrom="md"
              >
                HIPAA-ready
              </Badge>
            </Group>
          </Group>

          <Group gap="md" wrap="nowrap">
            <TextInput
              placeholder="Search patients, sessions, MRN..."
              leftSection={<IconSearch size={14} />}
              size="xs"
              radius="md"
              w={300}
              visibleFrom="md"
            />
            <Tooltip label="Notifications">
              <ActionIcon variant="subtle" color="gray" size="lg">
                <IconBell size={18} />
              </ActionIcon>
            </Tooltip>
            <Group gap="xs" wrap="nowrap" visibleFrom="sm">
              <Box ta="right">
                <Text size="xs" fw={600} lh={1.1}>
                  Maya Rodriguez, RN
                </Text>
                <Text size="10px" c="dimmed" lh={1.1}>
                  Emergency · St. Mary&apos;s
                </Text>
              </Box>
              <Avatar size="sm" color="clinical" radius="xl">
                MR
              </Avatar>
            </Group>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md" withBorder>
        <Stack gap="lg" h="100%">
          <Group gap="sm" align="center">
            <ThemeIcon
              size={36}
              radius="md"
              variant="gradient"
              gradient={{ from: "clinical.6", to: "trust.6", deg: 135 }}
            >
              <IconLanguage size={18} />
            </ThemeIcon>
            <Box>
              <Text fw={700} size="md" lh={1.1}>
                ajaia
              </Text>
              <Text size="10px" c="dimmed" lh={1.1}>
                Clinical Translator
              </Text>
            </Box>
          </Group>

          <Box>
            <Text
              size="10px"
              fw={600}
              c="dimmed"
              tt="uppercase"
              mb={6}
              style={{ letterSpacing: "0.05em" }}
            >
              Workstation
            </Text>
            <Stack gap={2}>
              {nav.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <NavLink
                    key={item.href}
                    component={Link}
                    href={item.href}
                    label={item.label}
                    leftSection={<Icon size={16} stroke={1.75} />}
                    active={active}
                    variant={active ? "filled" : "subtle"}
                    color="clinical"
                    style={{ borderRadius: rem(8) }}
                  />
                );
              })}
            </Stack>
          </Box>

          <Box style={{ marginTop: "auto" }}>
            <Divider mb="sm" />
            <Group gap="xs" align="center" px={6}>
              <ThemeIcon
                color="clinical"
                variant="light"
                size="sm"
                radius="xl"
              >
                <IconActivity size={12} />
              </ThemeIcon>
              <Box>
                <Text size="10px" fw={600} lh={1.1}>
                  Service healthy
                </Text>
                <Text size="9px" c="dimmed" lh={1.1}>
                  AES-256 · BAA active
                </Text>
              </Box>
            </Group>
          </Box>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
