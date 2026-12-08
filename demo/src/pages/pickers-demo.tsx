import {
  avatarColorForHue,
  CalendarRange,
  type CalendarRangeSelection,
  fluentComponents,
  IdentityAvatar,
  TagCombobox,
  type TagComboboxOption,
} from '@pstrikez/fluent-winui-theme';
import { CalendarRegular } from '@fluentui/react-icons';
import { useState } from 'react';

const { Button, Popover, PopoverSurface, PopoverTrigger, Tag, Text } = fluentComponents;

const REGIONS: TagComboboxOption[] = [
  { value: 'tyo', label: 'Tokyo' },
  { value: 'osa', label: 'Osaka' },
  { value: 'sin', label: 'Singapore' },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'iad', label: 'Virginia' },
];

const PEOPLE = [
  { name: 'Aiko Tanaka', hue: 20 },
  { name: 'Ben Ortiz', hue: 140 },
  { name: 'Chen Wei', hue: 220 },
  { name: 'Dana Ruiz', hue: 300 },
];

const today = new Date();
const isoDay = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// CalendarRange, TagCombobox and IdentityAvatar: the pickers taken with the 22573b2 sync.
export function PickersDemo() {
  const [range, setRange] = useState<CalendarRangeSelection>({ start: null, end: null });
  const [regions, setRegions] = useState<string[]>(['tyo']);
  const label = (option: TagComboboxOption) => option.label;
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-start gap-6">
        {/* The calendar sizes itself from the flyout surface it is drawn in. */}
        <Popover positioning="below-start" trapFocus>
          <PopoverTrigger disableButtonEnhancement><Button icon={<CalendarRegular />}>Choose dates</Button></PopoverTrigger>
          <PopoverSurface aria-label="Choose dates" className="fwt-date-range-surface">
            <CalendarRange autoFocus displayDate={isoDay(today)} onChange={setRange} value={range} />
          </PopoverSurface>
        </Popover>
        <Text className="text-fui-fg2 self-center">{range.start ? `${range.start} → ${range.end ?? '…'}` : 'Pick a start and an end day.'}</Text>
      </div>
      <div className="max-w-[420px]">
        <TagCombobox
          emptyMessage="No more regions"
          label="Regions"
          onChange={setRegions}
          options={REGIONS}
          placeholder="Add a region"
          renderOption={label}
          renderTag={option => <Tag>{option.label}</Tag>}
          value={regions}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {PEOPLE.map(person => <IdentityAvatar color={avatarColorForHue(person.hue)} key={person.name} name={person.name} />)}
      </div>
    </div>
  );
}
