import React, { useEffect, useState } from 'react';
import Header from '../Header';
import { Box, Button } from '@mui/material';

import { useNavigate, useSearchParams } from 'react-router-dom';
import { PATHS } from '../../../Routes/route.path';

import { createTakeout, getTakeOut, updateSetup } from '../../../service/api';
import { useSnackbar } from 'notistack';

import delIcon from '../../../assets/Icons/trash.svg';
import Loader from '../../Common/Loader';
import { Link } from 'react-router-dom';
import Time from './setup/Time';
import Deliveries from './setup/Deliveries';
import Taxes from './setup/Taxes';
import Banks from './setup/Banks';
import Banner from './setup/Banner';

const Setup = () => {
  const [searchParams] = useSearchParams();

  const [getLoader, setGetLoader] = useState(false);

  const isEdit = searchParams.get('edit') === 'true';

  const [selectedDays, setSelectedDays] = React.useState([]);

  const [duration, setDuration] = useState({
    from: null,
    to: null,
  });

  const [entries, setEntries] = useState([{ location: '', price: '' }]);

  const [taxes, setTaxes] = useState([{ name: '', percentage: '' }]);

  const [bankInfo, setBankInfo] = useState([
    { bankName: '', accountNo: '', accountName: '' },
  ]);

  const [imageUrl, setImageUrl] = useState(null);

  //  UPDATING DATA

  const [editData, setEditData] = useState(null);

  const handleGetSetup = async () => {
    setGetLoader(true);

    await getTakeOut()
      .then((res) => {
        if (res?.data?.status) {
          const data = res?.data?.result;
          setEditData(data);
        } else {
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setGetLoader(false);
      });
  };

  useEffect(() => {
    if (isEdit) {
      handleGetSetup();
    }
  }, [isEdit]);

  // HELPERS

  const { enqueueSnackbar } = useSnackbar();

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const navigate = useNavigate();

  const isLastEntryValid = () => {
    const last = entries[entries?.length - 1];
    return last.location !== '' && last.price !== '';
  };

  // EVERYTHING TAX ===

  const isLastEntryValidTaxes = () => {
    const last = taxes[taxes.length - 1];
    return last.name !== '' && last.percentage !== '';
  };

  // EVERYTHING ACCOUNTS

  const isLastEntryValidBanks = () => {
    const last = bankInfo[bankInfo.length - 1];
    return (
      last.bankName !== '' && last.accountNo !== '' && last.accountName !== ''
    );
  };

  // EVERYTHING IMAGE

  // CREATING SETUP API ===

  const [isLoading, setIsLoading] = useState(false);

  const handleProceed = async () => {
    setIsLoading(true);
    const total = selectedDays.reduce((sum, item) => sum + item, 0);
    await createTakeout(
      imageUrl,
      total,
      duration.from,
      duration.to,
      entries,
      taxes,
      bankInfo,
    )
      .then((res) => {
        if (res?.data?.status) {
          navigate(PATHS.DASHBOARD.TAKEOUT_MENU);
          handleAlert('success', `${res?.data?.success_message}`);
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  // === EDITING PLATFORM ====

  const updateSetupTime = (day, time) => {
    setSelectedDays(day);
    setDuration(time);
  };

  const updatePrevData = (value) => {
    setEntries(value);
  };

  const updatePrevTaxes = (value) => {
    setTaxes(value);
  };

  const updatePrevBanks = (value) => {
    setBankInfo(value);
  };

  const updateImageUrl = (url) => {
    setImageUrl(url);
  };

  const handleEditSetup = async () => {
    setIsLoading(true);
    const mappedDeliveries = entries?.map((acc) => ({
      takeoutDeliveryId: acc.takeoutDeliveryId || null,
      location: acc.location,
      price: acc.price,
    }));
    const total = selectedDays.reduce((sum, item) => sum + item, 0);
    await updateSetup(
      imageUrl,
      editData?.Time?.Id,
      total,
      duration.from,
      duration.to,
      mappedDeliveries,
      taxes,
      bankInfo,
    )
      .then((res) => {
        console.log(res);
        if (res?.data?.status) {
          handleAlert('success', `${res?.data?.success_message}`);
          handleGetSetup();
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  console.log(duration);

  return (
    <>
      {(isLoading || getLoader) && <Loader />}
      <Header title="Takeout Setup">
        <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}>
          <Link to={PATHS.DASHBOARD.ORDER_MANAGEMENT}>
            <Button
              variant="outlined"
              sx={{ height: '45px', borderRadius: '8px' }}
            >
              Back to Overview
            </Button>{' '}
          </Link>
          <Button
            onClick={isEdit ? handleEditSetup : handleProceed}
            variant="contained"
            sx={{ height: '45px', borderRadius: '8px' }}
          >
            {isEdit ? 'Update Changes' : 'Proceed to Next'}
          </Button>
        </Box>
      </Header>

      <Box sx={{ boxSizing: 'border-box', p: 3 }}>
        {/* DAYS AND TIME */}

        <Time
          isEdit={isEdit}
          editData={editData}
          updateSetupTime={updateSetupTime}
          handleAlert={handleAlert}
        />
        {/* LOCATIONS========================= */}
        <Deliveries
          prevData={editData}
          delIcon={delIcon}
          isEdit={isEdit}
          isLastEntryValid={isLastEntryValid}
          updatePrevData={updatePrevData}
          handleAlert={handleAlert}
        />

        {/* TAXES === */}
        <Taxes
          prevData={editData}
          isEdit={isEdit}
          delIcon={delIcon}
          isLastEntryValidTaxes={isLastEntryValidTaxes}
          updatePrevTaxes={updatePrevTaxes}
        />

        {/* BANK ACCOUNTS ========================= */}

        <Banks
          isEdit={isEdit}
          prevData={editData}
          delIcon={delIcon}
          isLastEntryValidBanks={isLastEntryValidBanks}
          updatePrevBanks={updatePrevBanks}
        />

        {/* IMAGE BANNER */}
        <Banner
          isEdit={isEdit}
          handleAlert={handleAlert}
          prevData={editData}
          updateImageUrl={updateImageUrl}
        />

        <Button
          onClick={isEdit ? handleEditSetup : handleProceed}
          variant="contained"
          sx={{ height: '55px', borderRadius: '12px', mt: 5, width: '50%' }}
        >
          {isEdit ? 'Update Changes' : 'Proceed to Next'}
        </Button>
      </Box>
    </>
  );
};

export default Setup;

export function bitmaskToDays(bitmask) {
  const daysMap = {
    1: 'Sunday',
    2: 'Monday',
    4: 'Tuesday',
    8: 'Wednesday',
    16: 'Thursday',
    32: 'Friday',
    64: 'Saturday',
  };

  return Object.keys(daysMap)
    .map(Number) // Convert keys to numbers
    .filter((dayBit) => (bitmask & dayBit) !== 0) // Check which bits are set
    .map((dayBit) => dayBit); // Get corresponding day names
}
