import { useState, useRef, useEffect } from 'react';
import {
  Button,
  Modal,
  Box,
  Grid,
  IconButton,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputAdornment,
  LinearProgress,
  InputLabel,
  Checkbox,
  Switch,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import galleryImg from '../../../assets/Icons/gallery.svg';

import { useSnackbar } from 'notistack';
import Loader from '../../Common/Loader';
import { useQueryModifierCategories } from '../../../service/queries';
import { IoIosArrowRoundDown, IoIosArrowRoundUp } from 'react-icons/io';
import {
  useCreateMenuMutation,
  useCreateModifierCategoryMutation,
  useCreateModifiers,
  useEditMenuMutation,
  useEditModifierMutation,
} from '../../../service/mutation';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  borderRadius: '10px',
  boxShadow: 24,
  bgcolor: 'background.paper',
  overflow: 'scroll',
  maxHeight: '70vh',

  pb: 3,
};
const style2 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  borderRadius: '10px',
  boxShadow: 24,
  bgcolor: 'background.paper',
  overflow: 'scroll',
  maxHeight: '40vh',

  pb: 3,
};

const CssTextField = styled(TextField)({
  height: '30px',
  '& label.Mui-focused': {},
  '& .MuiInput-underline:after': {},
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      border: 'none',
    },
    '&:hover fieldset': {
      border: 'none',
    },
    '&.Mui-focused fieldset': {
      border: 'none',
    },
  },
});
const CssSelect = styled(Select)({
  height: '30px',
  '& label.Mui-focused': {},
  '& .MuiInput-underline:after': {
    borderBottomColor: '#333',
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      border: 'none',
    },
    '&:hover fieldset': {
      border: 'none',
    },
    '&.Mui-focused fieldset': {
      border: 'none',

      outline: 'none',
    },
  },
});

const CreateModifier = ({ open, onClose, selectedMenu, refetch, isEdit }) => {
  const { enqueueSnackbar } = useSnackbar();

  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [Menu, setMenu] = useState('');
  const [Des, setDes] = useState('');
  const [value, setValue] = useState({
    MenuItem: '',
    Description: '',
    Price: '',
  });

  const [Category, setCategory] = useState('choose');
  const [availableCategories, setAvailableCategories] = useState([]);
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categoryID, setCategoryID] = useState(null);
  const [isRequired, setIsRequired] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);

  const [custom, setCustom] = useState('');

  const handleButtonClick = () => {
    fileInputRef.current.click(); // Trigger file input click
  };

  const [selectedFileURL, setSelectedFileURL] = useState(null);
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataURL = e.target.result;
        setSelectedFileURL(dataURL);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (selectedMenu && availableCategories) {
      setDes(selectedMenu?.Description);
      setMenu(selectedMenu?.Name);
      setValue({ ...value, Price: selectedMenu?.Price });
      setCategory(selectedMenu?.CategoryName || '');
      // setCategoryID(selectedMenu.CategoryId);
      // setSelectedFileURL(selectedMenu?.Image);
      setIsRequired(selectedMenu?.IsRequired);
      setIsAvailable(selectedMenu?.isAvailable);
    }
  }, [selectedMenu, availableCategories]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValue({
      ...value,
      [name]: value,
    });
  };

  const resetForm = () => {
    setValue({ MenuItem: '', Description: '', Price: '' });
    setCustom('');
    setSelectedFile('');
    setSelectedFileURL(null);
    setActiveStep(0);
    setMenu('');
    setDes('');
    setCategory('choose');
    setCategoryID(null);
  };

  const handleAlert = (variant, message) => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar(message, { variant });
  };

  const { mutateAsync: CreateModifier, isPending } = useCreateModifiers();

  const handleCreateModifier = async () => {
    setIsLoading(true);


    try {
      const res = await CreateModifier({
        name: Menu,
        description: Des,
        price: parseFloat(value.Price),
        categoryId: categoryID,
        isAvailable,
        isRequired,
      });

      setIsLoading(false);

      if (res?.data?.status) {
        handleAlert('success', `${res?.data?.success_message}`);
        resetForm();
        onClose();
      } else {
        handleAlert('error', `${res?.data?.error_message}`);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const { isPending: categoryLoading, data: categories } =
    useQueryModifierCategories();

  useEffect(() => {
    if (categories) {
      setAvailableCategories(categories?.data?.result);
    }
  }, [categories]);
  useEffect(() => {
    if (categoryLoading) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
  }, [categoryLoading]);

  const { mutateAsync: editModifier, isPending: isEditing } =
    useEditModifierMutation();
  const { mutateAsync: createModifierCategory, isPending: isCreating } =
    useCreateModifierCategoryMutation();

  const handleEditMenu = async () => {
    setIsLoading(true);

    try {
      const res = await editModifier({
        name: Menu,
        description: Des,
        price: value.Price,
        categoryId: categoryID,
        isAvailable,
        isRequired,
        id: selectedMenu?.Id,
      });

      setIsLoading(false);

      if (res?.data?.status) {
        handleAlert('success', `${res?.data?.success_message}`);
        resetForm();
        setActiveStep(0);
        onClose();
      } else {
        handleAlert('error', `${res?.data?.error_message}`);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };
  const handleCreateCategory = async () => {
    setIsLoading(true);

    try {
      const res = await createModifierCategory({
        name: custom,
      });

      setIsLoading(false);

      if (res?.data?.status) {
        handleAlert('success', `${res?.data?.success_message}`);
        setCustom('');
      } else {
        handleAlert('error', `${res?.data?.error_message}`);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  const handleSubmitButton = () => {
    if (isEdit) {
      handleEditMenu();
    } else {
      handleCreateModifier();
    }
  };

  const [openCategories, setOpenCategories] = useState(false);

  return (
    <>
      {(isLoading || loading) && <Loader />}
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="hide_scrollbar">
          <Box
            sx={{
              height: '60px',
              bgcolor: 'background.card',
              borderBottom: '1px solid #BC172F',
            }}
          >
            <Grid
              container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 2,
                py: 2,
              }}
            >
              <Grid item lg={4}>
                {activeStep > 0 && (
                  <IconButton onClick={() => setActiveStep(0)}>
                    <ChevronLeftIcon sx={{}} />
                  </IconButton>
                )}
              </Grid>
              <Grid item lg={4}>
                <Typography
                  sx={{
                    fontFamily: 'optima',
                    fontWeight: 700,
                    textAlign: 'center',
                    fontSize: '16px',
                  }}
                >
                  {selectedMenu
                    ? `Edit Modifier - ${selectedMenu.Name}`
                    : 'Add Modifier Item'}
                </Typography>
              </Grid>
              <Grid item align="right" lg={4}>
                <IconButton onClick={onClose}>
                  <CloseIcon sx={{}} />
                </IconButton>
              </Grid>
            </Grid>
          </Box>

          {activeStep === 0 ? (
            <>
              <Box sx={{ p: 3 }}>
                <Box
                  sx={{
                    bgcolor: 'background.card',
                    p: 2,
                    borderRadius: '10px',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid #ccc',
                      p: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                      Modifier Name
                    </Typography>
                    <Box sx={{ width: '60%' }}>
                      <CssTextField
                        fullWidth
                        name="MenuItem"
                        value={Menu}
                        onChange={(e) => setMenu(e.target.value)}
                        InputProps={{
                          style: {
                            fontFamily: 'outfit',
                            fontSize: '13px',
                            borderRadius: '10px',
                          },
                        }}
                        size="small"
                        placeholder="Modifier name"
                        id="custom-css-outlined-input"
                      />
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid #ccc',
                      p: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                      Description
                    </Typography>
                    <Box sx={{ width: '60%' }}>
                      <CssTextField
                        fullWidth
                        multiline
                        maxRows={2}
                        name="Description"
                        value={Des}
                        onChange={(e) => setDes(e.target.value)}
                        InputProps={{
                          style: {
                            fontFamily: 'outfit',
                            fontSize: '13px',
                            borderRadius: '10px',
                          },
                        }}
                        size="small"
                        placeholder="Enter description"
                        id="custom-css-outlined-input"
                      />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid #ccc',
                      p: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                      Price
                    </Typography>

                    <Box sx={{ width: '60%' }}>
                      <CssTextField
                        fullWidth
                        type="number"
                        name="Price"
                        value={value.Price}
                        onChange={handleChange}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <p>₦</p>
                            </InputAdornment>
                          ),
                          style: {
                            fontFamily: 'outfit',
                            fontSize: '13px',
                            borderRadius: '10px',
                          },
                        }}
                        size="small"
                        id="custom-css-outlined-input"
                      />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',

                      p: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                      Category
                    </Typography>

                    <Box sx={{ width: '60%' }}>
                      <MenuItem
                        onClick={() => {
                          setOpenCategories(true);
                          setCustom('');
                        }}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          columnGap: 2,
                        }}
                      >
                        <InputLabel>{Category}</InputLabel>
                        {openCategories ? (
                          <IoIosArrowRoundUp />
                        ) : (
                          <IoIosArrowRoundDown />
                        )}
                      </MenuItem>
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid',
                      p: 2,
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                        Availability
                      </Typography>
                      <Switch
                        size="large"
                        checked={isAvailable}
                        onChange={(e) => setIsAvailable(e.target.checked)}
                      />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                        Is this modifier required?
                      </Typography>
                      <Switch
                        size="large"
                        checked={isRequired}
                        onChange={(e) => setIsRequired(e.target.checked)}
                      />
                    </Box>
                  </Box>
                </Box>
                <Box align="right" sx={{ mt: 3 }}>
                  <Button
                    disabled={Category === 'choose'}
                    variant="contained"
                    sx={{borderRadius:'8px', height:'50px'}}
                    onClick={handleCreateModifier}
                  >
                    {isEdit ? "Update Modifier" : "Create Modifier"}
                  </Button>
                </Box>
              </Box>
            </>
          ) : (
            <>
              <Box align="center" sx={{ p: 3, bgcolor: '#BC172F' }}>
                <Typography sx={{ color: '#fff' }}>
                  Upload image of menu item
                </Typography>
              </Box>
              {isLoading && <LinearProgress />}
              <Box
                sx={{
                  m: 3,
                  border: '1px dashed #fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '300px',
                  rowGap: 2,
                  bgcolor: '#333',
                  backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${selectedFileURL})`,
                  backgroundSize: 'cover',
                  borderRadius: '8px',
                  backgroundPosition: 'center',
                }}
              >
                {selectedFileURL ? (
                  <Box>
                    {/* <Avatar
                      variant="square"
                      src={selectedFileURL}
                      sx={{ width: "100px", height: "100px" }}
                      alt="Selected File"
                      onClick={handleButtonClick}
                    /> */}
                  </Box>
                ) : (
                  <img
                    src={galleryImg}
                    alt="gallery_icon"
                    onClick={handleButtonClick}
                  />
                )}

                <Typography
                  sx={{ fontWeight: 200, fontSize: '12px', color: '#fff' }}
                >
                  Drag or drop your image here
                </Typography>
                <Button
                  onClick={handleButtonClick}
                  variant="contained"
                  sx={{
                    mt: 2,
                    background: '#ccc',
                    color: '#2b2b2b',
                    '&:hover': { background: '#fff' },
                  }}
                >
                  Browse Files
                </Button>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFileSelect}
                />
              </Box>
              <Box align="right" sx={{ m: 3 }}>
                <Button
                  sx={{ width: '130px', height: '50px', borderRadius: '8px' }}
                  variant="contained"
                  disabled={isLoading}
                  onClick={handleSubmitButton}
                >
                  {isEdit ? 'Updated Modifier' : 'Create Menu'}
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      <Modal open={openCategories} onClose={() => setOpenCategories(false)}>
        <Box sx={style2}>
          <MenuItem divider sx={{ fontSize: '12px' }} value="choose" disabled>
            Choose
          </MenuItem>
          {availableCategories?.length === 0 ? (
            <Typography
              sx={{
                textAlign: 'center',
                fontSize: '10px',
                mt: 1,
              }}
            >
              No category available <br />{' '}
              <span>Please create a custom category</span>
            </Typography>
          ) : (
            availableCategories?.map((item, index) => (
              <MenuItem
                divider
                key={index}
                onClick={() => {
                  setCategoryID(item?.Guid);
                  setCategory(item?.Name);
                  setOpenCategories(false);
                  setCustom('');
                }}
                value={item?.Guid}
                sx={{ fontSize: '12px', py: 2 }}
              >
                {item?.Name}
              </MenuItem>
            ))
          )}

          <Box sx={{ px: 2, mt: 1 }}>
            <TextField
              value={custom}
              onChange={(e) => {
                setCustom(e.target.value);
              }}
              label="Custom Category"
              InputProps={{ style: { borderRadius: '8px' } }}
              fullWidth
              margin="dense"
              placeholder="your choice"
            />

            <Button
              disabled={!custom}
              variant="contained"
              fullWidth
              sx={{ py: 2, borderRadius: '8px' }}
              onClick={() => {
                handleCreateCategory();
              }}
            >
              Create Custom
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default CreateModifier;
