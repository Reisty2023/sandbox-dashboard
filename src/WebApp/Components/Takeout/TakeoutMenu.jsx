import React, { useEffect, useMemo, useRef, useState } from 'react';
import Header from '../Header';
import {
  Box,
  Button,
  TextField,
  Tabs,
  Tab,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Switch,
  IconButton,
  Typography,
  CircularProgress,
} from '@mui/material';
import { MdOutlineRefresh, MdRemoveCircleOutline } from 'react-icons/md';
import { CiBookmarkRemove, CiEdit } from 'react-icons/ci';
import PropTypes from 'prop-types';
import TakeoutCreateMenu from './TakeoutCreateMenu';
import { deleteMenu, deleteModifier, updateMenuAvailable } from '../../../service/api';
import TableLoader from '../PointSystem/PointOverview';
import { GoTrash } from 'react-icons/go';
import DeleteModal from '../../Common/DeleteModal';
import useAlerts from '../../hooks/useAlerts';
import { IoIosArrowRoundBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import {
  useQueryGetModifiers,
  useQueryMenuCategories,
  useQueryMenuList,
} from '../../../service/queries';
import { useDeleteCategory } from '../../../service/mutation';
import CreateModifier from './CreaeModifier';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const TakeoutMenu = ({ headerName }) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [openModal, setOpenModal] = useState(false);
  
  const [openModifierModal, setOpenModifierModal] = useState(false);

  const [tableData, setTableData] = useState(null);

  const [filteredMenu, setFilteredMenu] = useState([]);

  const [availableCategories, setAvailableCategories] = useState([]);

  const { isPending, data, refetch } = useQueryMenuList();

  const { isPending: categoryLoading, data: categories } =
    useQueryMenuCategories();

  useEffect(() => {
    if (data) {
      setTableData(data?.data?.result?.flat());
    }
  }, [data]);

  useEffect(() => {
    if (categories) {
      setAvailableCategories(categories?.data?.result);
    }
  }, [categories]);

  // Memoized counts to avoid recalculating on each render
  const statusCounts = useMemo(() => {
    const counts = Object.fromEntries(
      availableCategories.map((cat) => [
        cat.Name,
        tableData?.filter((item) => item.Category === cat.Name).length || 0,
      ]),
    );
    return counts;
  }, [tableData, availableCategories]);

  const [searchTerm, setSearchTerm] = useState('');
  const [searchedMenu, setSearchedMenu] = useState(tableData);

  useEffect(() => {
    if (tableData) {
      setSearchedMenu(tableData);
    } else {
      setSearchedMenu([]);
    }
  }, [tableData]);

  const handleSearch = (event) => {
    const value = event.target.value.toLowerCase();
    setSearchTerm(value);

    const newSearchedData = tableData.filter((item) =>
      item.MenuItem.toLowerCase().includes(value),
    );
    setSearchedMenu(newSearchedData);
  };

  useEffect(() => {
    if (value === 0) {
      setFilteredMenu(searchedMenu);
    } else {
      const selectedCategory = availableCategories[value - 2]?.Name;

      const filtered = searchedMenu?.filter(
        (item) => item.Category === selectedCategory,
      );
      console.log(value);
      setFilteredMenu(filtered || []);
    }
  }, [value, searchedMenu, availableCategories]);

  const router = useNavigate();

  const tabRefs = useRef([]);

  const [openDelete, setOpenDelete] = useState(false);

  const [loading, setLoading] = useState(false);

  const { mutateAsync: deleteMenu } = useDeleteCategory();

    const handleAlert = useAlerts();

  const handleDelete = async () => {
    setLoading(true);

    try {
      const res = await deleteMenu(availableCategories[value - 2]?.Guid);
setLoading(false)
       if (res.data?.status) {
       
          handleAlert({
            message: `Category Deleted Successfully`,
            variant: 'success',
          });
         setValue(0)
          setOpenDelete(false);
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

const {data:modifiers, isPending:modifierPending, refetch:refetchModifier } = useQueryGetModifiers();


  return (
    <>
      <Header
        title={headerName || 'Takeout Menu Management'}
        description="Manage and customize your restaurant's menu, including item details, prices, and availability."
      >
        <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 3 }}>
          <TextField
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search a menu item"
            InputProps={{
              style: {
                borderRadius: '10px',
                background: '#fff',
                color: '#333',
                height: '45px',
              },
            }}
          />

          <Button
            startIcon={<MdOutlineRefresh />}
            variant="outlined"
            onClick={refetch}
            sx={{
              borderColor: '#fff',
              color: '#fff',
              borderRadius: '10px',
              height: '45px',
            }}
          >
            Refresh
          </Button>
        </Box>
      </Header>

      <Box sx={{ boxSizing: 'border-box', p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Button
            onClick={() => router(-1)}
            startIcon={<IoIosArrowRoundBack />}
            sx={{ borderRadius: '10px', height: '45px' }}
          >
            Go back
          </Button>
         <Box sx={{display:'flex',  columnGap:3}}>
           <Button
            onClick={() => setOpenModal(true)}
            variant="contained"
            sx={{ borderRadius: '10px', height: '45px' }}
          >
            Add to Menu List
          </Button>
          <Button
            onClick={() => setOpenModifierModal(true)}
            variant="contained"
            sx={{ borderRadius: '10px', height: '45px' }}
          >
            Create Modifier
          </Button>
         </Box>
        </Box>

        <Box sx={{ mt: 2 }}>
          <Box>
            <Box
              sx={{
                borderRadius: '8px 8px 0px 0px',
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: 'primary.main',
                position: 'relative',
              }}
            >
              {value !== 0 && tabRefs.current[value] && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: '-40px',
                    left: tabRefs.current[value]?.offsetLeft,
                    width: tabRefs.current[value]?.offsetWidth,
                    display: 'flex',
                    justifyContent: 'center',
                    zIndex: 10,
                  }}
                >
                  <IconButton
                    onClick={() => {
                      setOpenDelete(true);
                      console.log(
                        'Delete category:',
                        availableCategories[value - 2]?.Name,
                      );
                    }}
                    sx={{
                      '&:hover': {
                        backgroundColor: '#333',
                      },
                    }}
                  >
                    <MdRemoveCircleOutline
                      style={{ color: 'red', fontSize: '22px' }}
                    />
                  </IconButton>
                </Box>
              )}
              <Tabs
                variant="scrollable"
                scrollButtons="auto"
                textColor="#ffffff"
                TabIndicatorProps={{
                  style: {
                    background: '#fff',
                    borderRadius: '8px 8px 0px 0px',
                  },
                }}
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
              >
                <Tab
                  label={`All (${searchedMenu?.length || 0})`}
                  {...a11yProps(0)}
                />
                    <Tab
                  label={`Meal Modifier (${modifiers?.length || 0})`}
                  {...a11yProps(1)}
                />
                {availableCategories?.map((item, idx) => (
                  <Tab
                    key={item.Name}
                    label={`${item.Name} (${statusCounts[item?.Name] || 0})`}
                    {...a11yProps(idx + 2)}
                    ref={(el) => (tabRefs.current[idx + 2] = el)} //
                  />
                ))}
             
              </Tabs>
            </Box>

            <CustomTabPanel value={value} index={0}>
              <CustomTable
                isLoading={isPending || categoryLoading}
                menu={filteredMenu}
                refetch={refetch}
              />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <CustomTableModifier
                isLoading={modifierPending}
                menu={modifiers || []}
                refetch={refetchModifier}
              />
            </CustomTabPanel>

            {availableCategories?.map((cat, idx) => (
              <CustomTabPanel value={value} index={idx + 2}>
                <CustomTable
                  isLoading={isPending || categoryLoading}
                  menu={filteredMenu}
                  refetch={refetch}
                />
              </CustomTabPanel>
            ))}
          </Box>
        </Box>
      </Box>
      <TakeoutCreateMenu open={openModal} onClose={() => setOpenModal(false)} />
      <CreateModifier open={openModifierModal} onClose={() => setOpenModifierModal(false)} />

      <DeleteModal
        isLoading={loading}
        open={openDelete}
        handleClose={() => setOpenDelete(false)}
        handleDelete={handleDelete}
        name={`Category (${availableCategories[value - 2]?.Name})`}
      />
    </>
  );
};

export default TakeoutMenu;

const CustomTable = ({ isLoading, menu, refetch }) => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const restaurantLogo = localStorage.getItem('restaurantLogo');

  const [laden, setLaden] = useState(false);

  const [menuList, setMenuList] = useState(menu);
  useEffect(() => {
    setMenuList(menu);
  }, [menu]);

  const handleMenuAvailable = async (menuId, isAvailable) => {
    setLaden(true);
    // Optimistically update UI
    setMenuList((prev) =>
      prev.map((item) =>
        item.MenuId === menuId ? { ...item, IsAvailable: isAvailable } : item,
      ),
    );

    try {
      await updateMenuAvailable(menuId, isAvailable);
      setLaden(false);
    } catch (error) {
      console.error('Failed to update availability:', error);

      setLaden(false);
      // Optional: Revert state if failed
    }
  };

  const [openDelete, setOpenDelete] = useState(false);
  const [Loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await deleteMenu(selectedMenu.MenuId)
      .then((res) => {
        if (res.data?.status) {
          refetch();
          handleAlert({
            message: `Menu Deleted Successfully`,
            variant: 'success',
          });
          setOpenDelete(false);
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleAlert = useAlerts();

  return (
    <>
      {!menu || isLoading ? (
        <TableLoader />
      ) : (
        <>
          <TableContainer>
            <Table sx={{ border: '1px solid #ccc' }}>
              <TableHead sx={{ bgcolor: '#1a1a1a' }}>
                <TableRow>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>Menu Item</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Image</TableCell>
                  {/* <TableCell>Stock</TableCell> */}
                  <TableCell>
                    {laden ? (
                      <CircularProgress size={16} thickness={5} />
                    ) : (
                      'Availability'
                    )}
                  </TableCell>
                  <TableCell>{/* <CiEdit /> */}</TableCell>
                  <TableCell>{/* <CiEdit /> */}</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {menuList?.map((item, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography sx={{ whiteSpace: 'rowrap' }}>
                          {item.MenuItem}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography className="two-line-ellipsis">
                          {item?.Description}
                        </Typography>
                      </TableCell>
                      <TableCell> ₦{item?.Price?.toLocaleString()} </TableCell>
                      <TableCell>{item?.Category}</TableCell>
                      <TableCell>
                        <img
                          src={item?.Image || restaurantLogo}
                          style={{
                            width: '100px',
                            height: '70px',
                            borderRadius: '8px',
                          }}
                        />
                      </TableCell>
                      {/* <TableCell>20</TableCell> */}
                      <TableCell>
                        <Switch
                          checked={item?.IsAvailable}
                          onChange={(e) =>
                            handleMenuAvailable(item.MenuId, e.target.checked)
                          }
                        />
                      </TableCell>
                      <TableCell
                        onClick={() => {
                          setOpenModal(true);
                          setSelectedMenu(item);
                        }}
                      >
                        <CiEdit />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            setOpenDelete(true);
                            setSelectedMenu(item);
                          }}
                        >
                          <GoTrash />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      <DeleteModal
        isLoading={Loading}
        open={openDelete}
        handleClose={() => setOpenDelete(false)}
        handleDelete={handleDelete}
        name={`Menu (${selectedMenu?.MenuItem})`}
      />

      <TakeoutCreateMenu
        open={openModal}
        onClose={() => setOpenModal(false)}
        selectedMenu={selectedMenu}
        refetch={refetch}
        isEdit={true}
      />
    </>
  );
};
const CustomTableModifier = ({ isLoading, menu, refetch }) => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const restaurantLogo = localStorage.getItem('restaurantLogo');

  const [laden, setLaden] = useState(false);

  const [menuList, setMenuList] = useState(menu);
  useEffect(() => {
    setMenuList(menu);
  }, [menu]);

  const handleMenuAvailable = async (id, isAvailable) => {
    setLaden(true);
    // Optimistically update UI
    setMenuList((prev) =>
      prev.map((item) =>
        item.Id === id ? { ...item, IsAvailable: isAvailable } : item,
      ),
    );

    try {
      await updateMenuAvailable(id, isAvailable);
      setLaden(false);
    } catch (error) {
      console.error('Failed to update availability:', error);

      setLaden(false);
      // Optional: Revert state if failed
    }
  };

  const [openDelete, setOpenDelete] = useState(false);
  const [Loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await deleteModifier(selectedMenu.Id)
      .then((res) => {
        if (res.data?.status) {
          refetch();
          handleAlert({
            message: `Modifier Deleted Successfully`,
            variant: 'success',
          });
          setOpenDelete(false);
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleAlert = useAlerts();

  return (
    <>
      {!menu || isLoading ? (
        <TableLoader />
      ) : (
        <>
          <TableContainer>
            <Table sx={{ border: '1px solid #ccc' }}>
              <TableHead sx={{ bgcolor: '#1a1a1a' }}>
                <TableRow>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>Name</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Category</TableCell>
                  {/* <TableCell>Image</TableCell> */}
                  {/* <TableCell>Stock</TableCell> */}
                  <TableCell>
                    {laden ? (
                      <CircularProgress size={16} thickness={5} />
                    ) : (
                      'Availability'
                    )}
                  </TableCell>
                  <TableCell>
                    {laden ? (
                      <CircularProgress size={16} thickness={5} />
                    ) : (
                      'Required'
                    )}
                  </TableCell>
                  <TableCell>{/* <CiEdit /> */}</TableCell>
                  <TableCell>{/* <CiEdit /> */}</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {menuList?.map((item, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography sx={{ whiteSpace: 'rowrap' }}>
                          {item.Name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography className="two-line-ellipsis">
                          {item?.Description}
                        </Typography>
                      </TableCell>
                      <TableCell> ₦{item?.Price?.toLocaleString()} </TableCell>
                      <TableCell>{item?.CategoryName}</TableCell>
                      {/* <TableCell>
                        <img
                          src={item?.Image || restaurantLogo}
                          style={{
                            width: '100px',
                            height: '70px',
                            borderRadius: '8px',
                          }}
                        />
                      </TableCell> */}
                      {/* <TableCell>20</TableCell> */}
                      <TableCell>
                        <Switch
                        disabled
                          checked={item?.IsAvailable}
                          onChange={(e) =>
                            handleMenuAvailable(item.Id, e.target.checked)
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Switch
                        disabled
                          checked={item?.IsRequired}
                          onChange={(e) =>
                            handleMenuAvailable(item.Id, e.target.checked)
                          }
                        />
                      </TableCell>
                      <TableCell
                        onClick={() => {
                          setOpenModal(true);
                          setSelectedMenu(item);
                        }}
                      >
                        <CiEdit />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            setOpenDelete(true);
                            setSelectedMenu(item);
                          }}
                        >
                          <GoTrash />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      <DeleteModal
        isLoading={Loading}
        open={openDelete}
        handleClose={() => setOpenDelete(false)}
        handleDelete={handleDelete}
        name={`Modifier (${selectedMenu?.Name})`}
      />

       <CreateModifier     open={openModal}
        onClose={() => setOpenModal(false)}
        selectedMenu={selectedMenu}
        refetch={refetch}
        isEdit={true} />

    </>
  );
};
