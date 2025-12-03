import React from 'react';
import { Box, Tab, Tabs } from '@mui/material';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`custom-tabpanel-${index}`}
      aria-labelledby={`custom-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
    </div>
  );
}

const RsTabs = ({ tabs, actionButton, tabsSx }) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box
        sx={{
      
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          mb: 3,
          columnGap:3
        }}
      >
        <Tabs value={value} onChange={handleChange} aria-label="custom tabs" sx={{flex:1, borderBottom: 1,
          borderColor: 'divider', ...tabsSx}}>
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              label={tab.label}
              id={`custom-tab-${index}`}
              aria-controls={`custom-tabpanel-${index}`}
            />
          ))}
        </Tabs>

        {actionButton}
      </Box>

      {tabs.map((tab, index) => (
        <TabPanel key={index} value={value} index={index}>
          {tab.content}
        </TabPanel>
      ))}
    </>
  );
};

export default RsTabs;
