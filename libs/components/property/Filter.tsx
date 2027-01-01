import { useState } from "react";
import {
  Button,
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import RefreshIcon from "@mui/icons-material/Refresh";

const propertyLocations = [
  "SEOUL",
  "BUSAN",
  "INCHEON",
  "DAEGU",
  "GYEONGJU",
  "GWANGJU",
  "CHONJU",
  "DAEJON",
  "JEJU",
];
const propertyTypes = ["APARTMENT", "VILLA", "HOUSE"];
const propertyOptions = ["Barter", "Rent"];
const propertySquare = [0, 25, 50, 75, 100, 125, 150, 200, 300, 500];

const MenuProps = { PaperProps: { style: { maxHeight: "200px" } } };

interface PropertyFilter {
  text: string;
  locations: string[];
  types: string[];
  options: string[];
  rooms: number[];
  beds: number[];
  squares: { start: number; end: number };
  prices: { start: number; end: number };
}

const initialFilter: PropertyFilter = {
  text: "",
  locations: [],
  types: [],
  options: [],
  rooms: [],
  beds: [],
  squares: { start: 0, end: 500 },
  prices: { start: 0, end: 2000000 },
};

const toggle = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

interface CheckboxListProps {
  values: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

const CheckboxList = ({ values, selected, onToggle }: CheckboxListProps) => (
  <>
    {values.map((value) => (
      <Stack className={"input-box"} key={value}>
        <Checkbox
          id={value}
          className={"property-checkbox"}
          color="default"
          size="small"
          checked={selected.includes(value)}
          onChange={() => onToggle(value)}
        />
        <label htmlFor={value} style={{ cursor: "pointer" }}>
          <Typography className={"property-type"}>{value}</Typography>
        </label>
      </Stack>
    ))}
  </>
);

interface NumberGroupProps {
  selected: number[];
  onChange: (selected: number[]) => void;
}

/** "Any" clears the selection, other buttons toggle their own number **/
const NumberGroup = ({ selected, onChange }: NumberGroupProps) => (
  <Stack className={"button-group"}>
    {[0, 1, 2, 3, 4, 5].map((value) => {
      const active = value === 0 ? selected.length === 0 : selected.includes(value);
      return (
        <Button
          key={value}
          sx={{
            minWidth: 0,
            borderRadius: value === 0 ? "12px 0 0 12px" : value === 5 ? "0 12px 12px 0" : 0,
            border: active ? "2px solid #181A20" : "1px solid #b9b9b9",
            borderLeft: active || value === 0 ? undefined : "none",
          }}
          onClick={() => onChange(value === 0 ? [] : toggle(selected, value))}
        >
          {value === 0 ? "Any" : value === 5 ? "5+" : value}
        </Button>
      );
    })}
  </Stack>
);

const Filter = () => {
  const [filter, setFilter] = useState<PropertyFilter>(initialFilter);
  const [showMore, setShowMore] = useState(false);

  /** HANDLERS **/
  const updateFilter = (changes: Partial<PropertyFilter>) => {
    setFilter((prev) => ({ ...prev, ...changes }));
  };

  const priceHandler = (value: string, bound: "start" | "end") => {
    const price = Number(value);
    if (price >= 0) updateFilter({ prices: { ...filter.prices, [bound]: price } });
  };

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            value={filter.text}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking for?"}
            onChange={(e) => updateFilter({ text: e.target.value })}
            endAdornment={
              filter.text && <CancelRoundedIcon onClick={() => updateFilter({ text: "" })} />
            }
          />
          <img src="/img/icons/search_icon.png" alt="" />
          <Tooltip title="Reset">
            <IconButton onClick={() => setFilter(initialFilter)}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack
          className={"property-location"}
          style={{ height: showMore || filter.locations.length ? "253px" : "115px" }}
          onMouseEnter={() => setShowMore(true)}
          onMouseLeave={() => setShowMore(false)}
        >
          <CheckboxList
            values={propertyLocations}
            selected={filter.locations}
            onToggle={(value) => updateFilter({ locations: toggle(filter.locations, value) })}
          />
        </Stack>
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        <CheckboxList
          values={propertyTypes}
          selected={filter.types}
          onToggle={(value) => updateFilter({ types: toggle(filter.types, value) })}
        />
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        <NumberGroup selected={filter.rooms} onChange={(rooms) => updateFilter({ rooms })} />
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <NumberGroup selected={filter.beds} onChange={(beds) => updateFilter({ beds })} />
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        <CheckboxList
          values={propertyOptions}
          selected={filter.options}
          onToggle={(value) => updateFilter({ options: toggle(filter.options, value) })}
        />
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className={"square-year-input"}>
          <FormControl>
            <InputLabel id="square-min-label">Min</InputLabel>
            <Select
              labelId="square-min-label"
              label="Min"
              value={filter.squares.start}
              onChange={(e) =>
                updateFilter({ squares: { ...filter.squares, start: Number(e.target.value) } })
              }
              MenuProps={MenuProps}
            >
              {propertySquare.map((square) => (
                <MenuItem value={square} disabled={filter.squares.end < square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className={"central-divider"}></div>
          <FormControl>
            <InputLabel id="square-max-label">Max</InputLabel>
            <Select
              labelId="square-max-label"
              label="Max"
              value={filter.squares.end}
              onChange={(e) =>
                updateFilter({ squares: { ...filter.squares, end: Number(e.target.value) } })
              }
              MenuProps={MenuProps}
            >
              {propertySquare.map((square) => (
                <MenuItem value={square} disabled={filter.squares.start > square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className={"square-year-input"}>
          <input
            type="number"
            placeholder="$ min"
            min={0}
            value={filter.prices.start}
            onChange={(e) => priceHandler(e.target.value, "start")}
          />
          <div className={"central-divider"}></div>
          <input
            type="number"
            placeholder="$ max"
            min={0}
            value={filter.prices.end}
            onChange={(e) => priceHandler(e.target.value, "end")}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
