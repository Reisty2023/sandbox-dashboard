
import { useState,  useEffect } from 'react';
import {
  Button,
  Box,
  IconButton,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Switch,
} from '@mui/material';

import {  useTheme } from '@mui/material/styles';

import {
  useQueryGetModifiers,

} from '../../../service/queries';

import { MdOutlineExpandMore } from 'react-icons/md';
import CustomTextField from '../CustomField/CustomTextField';
import OutlinedInput from '@mui/material/OutlinedInput';

import delIcon from '../../../assets/Icons/trash.svg'

import Chip from '@mui/material/Chip';

const CustomizeModifiers = () => {
  const theme = useTheme();
  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  const [entries, setEntries] = useState([
    { name: '', modifier: [], availability: false },
  ]);

  function getStyles(name, modifier, theme) {
    return {
      fontWeight: modifier?.includes(name)
        ? theme.typography.fontWeightMedium
        : theme.typography.fontWeightRegular,
    };
  }

  const handleAddMore = () => {
    setEntries([...entries, { name: '', modifier: [], availability: false }]);
  };

  const handleRemove = (index) => {
    const updated = [...entries];
    updated.splice(index, 1);
    setEntries(updated);
  };
  const {
    data: modifiers,
    isPending: modifierPending,
    refetch: refetchModifier,
  } = useQueryGetModifiers();
  const formatted_modifiers = modifiers?.map((acc) => ({
    label: acc.Name,
    key: acc.Id,
  }));

  const handleInputChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const handleChange = (event, index) => {
    const {
      target: { value },
    } = event;

    // Ensure array type for multiple select
    handleInputChange(
      index,
      'modifier',
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  const handleSwitchChange = (event, index) => {
    handleInputChange(index, 'availability', event.target.checked);
  };

  console.log("Modifiers", entries)
  return (
   <>
{
 (modifiers && modifiers.length > 0) ? (
   <Accordion sx={{ borderRadius: '12px' }}>
      <AccordionSummary
        expandIcon={<MdOutlineExpandMore />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Box>
          <Typography sx={{ fontFamily: 'optima' }}>Add Modifiers</Typography>
          <Typography sx={{ fontSize: '12px' }}>
            Customize your preferred extras, toppings, or side options.
          </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ mt: 1 }}>
          {entries.map((entry, idx) => (
            <Box sx={{mb:2, }} key={idx}>
             <Box sx={{display:'flex', columnGap:2, alignItems:'center'}}>
               <Typography>Modifier {idx + 1}</Typography>
                <IconButton
                                  onClick={() => handleRemove(idx)}
                                  sx={{ display: idx === 0 && 'none' }}
                                >
                                  <img src={delIcon} />
                                </IconButton>
             </Box>
              <Box
                sx={{
                  mt: 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  columnGap: 3,
                }}
              >
                <Box>
                  <CustomTextField
                    name="Name"
                    value={entry.name}
                    onChange={(e) =>
                      handleInputChange(idx, 'name', e.target.value)
                    }
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <InputLabel>Select</InputLabel>
                  <Select
                    fullWidth
                    margin="dense"
                    labelId="demo-multiple-chip-label"
                    id="demo-multiple-chip"
                    multiple
                    sx={{mt:0.5, borderRadius:'8px'}}
                    value={entry.modifier}
                    onChange={(e) => handleChange(e, idx)}
                    input={
                      <OutlinedInput
                      margin='dense'
                        inputProps={{
                          style: {
                            fontFamily: 'outfit',
                            fontSize: '12px',
                            borderRadius: '10px',
                            fontWeight: 500,
                            color: 'text.primary',

                            // Replace with your desired font family
                          },
                        }}
                        id="select-multiple-chip"
                        label="Chip"
                      />
                    }
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} sx={{fontSize:'12px'}} />
                        ))}
                      </Box>
                    )}
                    MenuProps={MenuProps}
                  >
                    {formatted_modifiers.map((item) => (
                      <MenuItem
                        key={item.key}
                        value={item.label}
                        style={getStyles(item.name, item.modifier, theme)}
                      >
                        {item.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box>
                  <Switch
                    checked={entry.availability}
                    onChange={(e) => handleSwitchChange(e, idx)}
                    size="large"
                  />
                </Box>
                 
              </Box>
            </Box>
          ))}
        </Box>
        <Button
          onClick={handleAddMore}
          variant="contained"
          sx={{
            width: '150px',
            height: '50px',
            borderRadius: '8px',
            mt: 2,
          }}
        >
          Add Modifier
        </Button>
      </AccordionDetails>
    </Accordion>
 ):(
  <>
<Typography>No modifier options available. Add a modifier to enhance extras for this menu</Typography>
  </>
 )
}

   </>
  );
};

export default CustomizeModifiers