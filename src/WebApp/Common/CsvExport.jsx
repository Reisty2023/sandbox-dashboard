import { saveAs } from 'file-saver';
import { unparse } from 'papaparse';
import { Button, InputLabel } from '@mui/material';
import { TbFileTypeCsv } from 'react-icons/tb';
import { RsButton } from '../Components/ui';

const CsvExport = ({ data, name }) => {
  const handleExport = () => {
    const csv = unparse(data);

    const blob = new Blob([csv], { type: 'text/csv; charset=utf-8;' });

    saveAs(blob, `${name}.csv`);
  };
  return (
    <>
      <RsButton
        disabled={!data || data.length === 0}
        startIcon={<TbFileTypeCsv />}
        variant="primary"
        onClick={handleExport}
      
        title={"Export as CSV"}
      />
     
   
    </>
  );
};

export default CsvExport;
