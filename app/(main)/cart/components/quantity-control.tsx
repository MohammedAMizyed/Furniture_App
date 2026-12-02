"use client"

import { ActionIcon, Group, Text } from "@mantine/core"
import { MdAdd, MdRemove } from "react-icons/md"

type Props = {
  quantity: number
  max: number
  onChange: (quantity: number) => void
}

export default function QuantityControl({ quantity, max, onChange }: Props) {
  return (
    <Group
      gap={4}
      wrap="nowrap"
      className="w-fit rounded-md border border-[#9F9F9F] px-1 py-0.5"
    >
      <ActionIcon
        variant="subtle"
        color="dark"
        size="sm"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        <MdRemove />
      </ActionIcon>
      <Text component="span" w={28} ta="center" fw={500} aria-live="polite">
        {quantity}
      </Text>
      <ActionIcon
        variant="subtle"
        color="dark"
        size="sm"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
      >
        <MdAdd />
      </ActionIcon>
    </Group>
  )
}
