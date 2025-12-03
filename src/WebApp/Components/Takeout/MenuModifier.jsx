import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { useQueryGetModifiers } from '../../../service/queries';
import { MdOutlineExpandMore } from 'react-icons/md';

const CustomizeModifiers = ({ updateSelectedModifier }) => {
  const {
    data: modifiers,
    isPending: modifierPending,
    refetch: refetchModifier,
  } = useQueryGetModifiers();

  const [selectedModifiers, setSelectedModifiers] = useState([]);

  useEffect(() => {
    if (selectedModifiers) {
      updateSelectedModifier(selectedModifiers);
    }
  }, [selectedModifiers]);

  return (
    <>
      {modifiers && modifiers.length > 0 ? (
        <Accordion sx={{ borderRadius: '12px' }}>
          <AccordionSummary
            expandIcon={<MdOutlineExpandMore />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Box>
              <Typography sx={{ fontFamily: 'optima' }}>
                Add Modifiers
              </Typography>
              <Typography sx={{ fontSize: '12px' }}>
                Customize your preferred extras, toppings, or side options.
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Box sx={{ mb: 0 }}>
              <InputLabel sx={{ mb: 1 }}>Select</InputLabel>
              <CheckboxesTags
                modifiers={modifiers}
                loading={modifierPending}
                updateModifier={setSelectedModifiers}
              />
            </Box>
          </AccordionDetails>
        </Accordion>
      ) : (
        <>
          <Typography>
            No modifier options available. Add a modifier to enhance extras for
            this menu
          </Typography>
        </>
      )}
    </>
  );
};

export default CustomizeModifiers;

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

function CheckboxesTags({ modifiers, loading, updateModifier }) {
  const [selectedModifiers, setSelectedModifiers] = useState([]);

  useEffect(() => {
    if (selectedModifiers) {
      const formattedModifiers = selectedModifiers.map((item) => item.Id);
      updateModifier(formattedModifiers);
    }
  }, [selectedModifiers]);

  return (
    <Autocomplete
      multiple
      id="checkboxes-tags-demo"
      options={modifiers}
      loading={loading}
      disableCloseOnSelect
      value={selectedModifiers}
      onChange={(event, newValue) => {
        setSelectedModifiers(newValue);
      }}
      sx={{ borderRadius: '8px' }}
      getOptionLabel={(option) => option.Name}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        return (
          <li key={key} {...optionProps}>
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selected}
            />
            {option.Name}
          </li>
        );
      }}
      style={{ width: 500 }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Modifiers"
          InputProps={{
            ...params.InputProps,
            style: {
              borderRadius: '8px',
            },
          }}
        />
      )}
    />
  );
}
