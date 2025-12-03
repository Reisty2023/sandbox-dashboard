import axios from 'axios';
import { logoutUser } from '../../store/userSlice';
import { store } from '../../store/store';
import { handleAxiosGlobalError } from '../../Utility/errorHandler';
import SnackbarUtils from '../../Utility/SnacbarUtils';

export function buildSafeFormData(dataObject) {
  const formData = new FormData();

  Object.entries(dataObject).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value);
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  return formData;
}

const apiKey = process.env.REACT_APP_API_KEY;
const baseUrl = process.env.REACT_APP_BASE_URL;

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (token) prom.resolve(token);
    else prom.reject(error);
  });
  failedQueue = [];
};

const apiClient = axios.create({
  baseURL: baseUrl,
  timeout: 120000,
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const token = userInfo?.access_token;
    const selectedRestaurant = localStorage.getItem('restaurantID');

    if (token) config.headers['Authorization'] = `Bearer ${token}`;
    config.headers['apiKey'] = apiKey;

    if (selectedRestaurant) {
      config.params = config.params || {};
      config.params.restaurantID = selectedRestaurant;
    }

    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers['Authorization'] = `Bearer ${token}`;
          return apiClient(originalRequest);
        });
      }

      isRefreshing = true;
      const refreshToken = JSON.parse(
        localStorage.getItem('userInfo'),
      )?.refresh_token;

      if (!refreshToken) {
        isRefreshing = false;
        handleUnauthorized();
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.post(
          `${baseUrl}/auth/refresh_jwt`,
          { value: refreshToken },
          {
            headers: {
              apiKey: apiKey,
            },
          },
        );
        if (data.status === false) {
          isRefreshing = false;
          handleUnauthorized();
        } else {
          const newToken = data.result.access_token;

          const userInfo = data.result;
          localStorage.setItem('userInfo', JSON.stringify(userInfo));

          apiClient.defaults.headers.common['Authorization'] =
            `Bearer ${newToken}`;
          processQueue(null, newToken);
          isRefreshing = false;

          originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        }
      } catch (err) {
        processQueue(err, null);
        isRefreshing = false;
        handleUnauthorized();
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(undefined, handleAxiosGlobalError);

function handleUnauthorized() {
  localStorage.removeItem('userInfo');
  store.dispatch(logoutUser()); // 🔥 RESET redux auth state
  SnackbarUtils.error('Session expired. Please log in again.');
  window.location.href = '/login'; // 🔀 Redirect
}

export default apiClient;

// ALL GET REQUEST ======================= ******************************************************************************************************************************************************************************************

const getAllRestuarants = async () => {
  return apiClient.get('/restaurantmanagement/owner/all_restaurants');
};
const getRestuarentProfile = () => {
  return apiClient.get(`/restaurantmanagement/owner/all_restaurants`);
};

const getBasicInfo = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/restaurantmanagement/get_restaurant/${selectedRestaurant}`,
  );
};

const getOfferings = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/restaurantmanagement/get_offerings/${selectedRestaurant}`,
  );
};
const getGallery = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/restaurantmanagement/get_all_photos/${selectedRestaurant}`,
  );
};
const getMenuList = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/get_restaurant_menu/${selectedRestaurant}`,
  );
};

const getFloorPlan = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/floor_plan/all/${selectedRestaurant}`,
  );
};

const getSingleFloorPlan = (id) => {
  return apiClient.get(`restaurantmanagement/floor_plan/get/${id}`);
};
const getGuestBook = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/get_all_guests/${selectedRestaurant}`,
  );
};

const getGuestTags = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/restaurant/tag/${selectedRestaurant}`,
  );
};

const getReservations = (date) => {
  return apiClient.get(
    `reservation/owner/get_reservations?bookingDate=${date}`,
  );
};

const getReservationHours = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/get_all_reservation_hour/${selectedRestaurant}`,
  );
};
const getDashboardOverview = (start, end) => {
  return apiClient.get(
    `reservation/owner/get_day_reservation_stats?Start=${start}&End=${end}`,
  );
};

const getDashboardOverviewValue = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `reservation/owner/dashborard_overview?restaurantId=${selectedRestaurant}`,
  );
};
const getDashboardOverviewAnalysis = (start, end) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `reservation/owner/dashborard_overview?restaurantId=${selectedRestaurant}&Start=${start}&End=${end || start}`,
  );
};

const getDashboadTables = (dayInterval) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `reservation/owner/reservation_overview?restaurantId=${selectedRestaurant}&dayInterval=${dayInterval}`,
  );
};
const getAdvancedReservationTables = (start, end) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `advancedreport/reservation_overview?restaurantId=${selectedRestaurant}&Start=${start}&end=${
      end || start
    }`,
  );
};

const getEvent = async () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(`restaurantevent/all/${selectedRestaurant}`);
};

const getAllTickets = (id) => {
  return apiClient.get(`restaurantevent/${id}`);
};
const getOpeningHours = (id, Date, Size, floor, isName) => {
  // const isId = /^[0-9a-fA-F-]{36}$/.test(floor); // checks if it's likely a UUID
  const floorParam = `FloorPlanId=${floor}`
   

  return apiClient.get(
    `/reservation/guest/restaurant_opening_hour?RestaurantId=${id}&${floorParam}&Date=${Date}&Size=${Size}&IsWalkIn=true`,
  );
};

const getReservationNotes = (date) => {
  // return apiClient.get(
  //   `/reservation/owner/dashborard_overview?restaurantId=${selectedRestaurant}&days=${date}`
  // );
};

const getGuestAnalysis = (id) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/restaurant/${selectedRestaurant}/${id}`,
  );
};

const getAllSpecialOccasion = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/owner/${selectedRestaurant}/special_occasion/all`,
  );
};

const getAdvancedReportData = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(`/advancedreport/headers/${selectedRestaurant}`);
};

const getRatingsReport = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(`/advancedreport/ratings/${selectedRestaurant}`);
};

const getMembers = () => {
  return apiClient.get('/restaurantprofile/get_teams');
};

const getPermissions = () => {
  return apiClient.get('/restaurantprofile/valid_permissions');
};

const getMemberPermision = (id) => {
  return apiClient.get(`/restaurantprofile/team_permissions/${id}`);
};

const getReservationReport = (start, end) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/advancedreport/reservations_analytics?restaurantId=${selectedRestaurant}&Start=${start}&End=${
      end || start
    }`,
  );
};

const getExperienceReport = (start, end) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/advancedreport/experience_analytics?restaurantId=${selectedRestaurant}&Start=${start}&End=${end || start}`,
  );
};
const getExperienceSold = (eventId, start, end) => {
  return apiClient.get(
    `/advancedreport/sold_ticket_analytics?eventId=${eventId}&Start=${start}&End=${end || start}`,
  );
};

const getDashboardReviews = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(`/restaurantmanagement/reviews/${selectedRestaurant}`);
};

const getReservationWaitlist = () => {
  return apiClient.get('/reservationwaitlist/all');
};

const getSeatingArea = (id) => {
  return apiClient.get(`/restaurantmanagement/seating_area/all/${id}`);
};

const getPointSystemDetails = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(`/pointsystem/${selectedRestaurant}`);
};
const getPoints = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');

  return apiClient.get(`/pointsystem/analytics/${selectedRestaurant}`);
};

const getTopCustomers = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/pointsystem/restaurant/top_customers/${selectedRestaurant}`,
  );
};

const getRedemtionCustomer = (value) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');

  return apiClient.get(
    `pointsystem/redemptions?restaurantId=${selectedRestaurant}&pointRedemptionStatus=${value}`,
  );
};

const getPointGuestList = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/pointsystem/restaurant/guestbook/${selectedRestaurant}`,
  );
};

const getLocalization = () => {
  return apiClient.get('/takeout/neighborhood');
};

const getImageUrl = (Image, onUploadProgress) => {
  const formData = new FormData();
  formData.append('Image', Image);

  return apiClient.post('/takeout/new_image/upload', formData, {
    onUploadProgress: (progressEvent) => {
      if (onUploadProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total,
        );
        onUploadProgress(percentCompleted);
      }
    },
  });
};

const getTakeoutOverview = (start, end) => {
  const restaurantId = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/takeoutorder/restaurant/${restaurantId}/overview?Start=${start}&End=${
      end || start
    }`,
  );
};

const getTakeOut = () => {
  const restaurantId = localStorage.getItem('restaurantID');
  return apiClient.get(`/takeout/${restaurantId}`);
};

const getOrderDetails = (id) => {
  return apiClient.get(`/takeoutorder/${id}`);
};

const getDeliveryStatus = () => {
  return apiClient.get('/takeoutorder/delivery_status/all');
};

const searchGuestBook = (searchParams) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.get(
    `restaurantmanagement/search_guests?text=${searchParams}&restaurantId=${selectedRestaurant}`,
  );
};

const getMenuCategories = async () => {
  const restaurantId = localStorage.getItem('restaurantID');
  return apiClient.get(`/restaurantmanagement/menu/categories/${restaurantId}`);
};
const getModifierCategories = async () => {
  const restaurantId = localStorage.getItem('restaurantID');
  return apiClient.get(
    `/restaurantmanagement/modifier/categories/${restaurantId}`,
  );
};

const findUserByEmail = (email) => {
  const payload = {
    email,
  };
  return apiClient.get(`userprofile/get_user_details_by_email`, { payload });
};

const getModifiers = async () => {
  const restaurantId = localStorage.getItem('restaurantID');
  return apiClient.get(`/restaurantmanagement/modifiers/${restaurantId}`);
};

const getDepositCharge = () => {
  const restaurantId = localStorage.getItem('restaurantID');

  return apiClient.get(`/reservationdeposit/restaurant/${restaurantId}`);
};

// ALL POST REQUEST ======================= ******************************************************************************************************************************************************************************************

const createBasicInfo = (
  restaurantName,
  adminFullName,
  emailAddress,
  restaurantWebsite,
  phoneNumber,
  country,
  lga,
  state,
  address,
  averageCost,
  logo,
  description,
  latitude,
  longitude,
) => {
  const formData = new FormData();
  formData.append('RestaurantName', restaurantName);
  formData.append('AdminFullName', adminFullName);
  formData.append('EmailAddress', emailAddress);
  formData.append('RestaurantWebsite', restaurantWebsite);
  formData.append('PhoneNumber', phoneNumber);
  formData.append('Country', country);
  formData.append('LGA', lga);
  formData.append('State', state);
  formData.append('Address', address);
  formData.append('AverageCost', averageCost);
  formData.append('Logo', logo); // Assuming logo is a File or Blob object
  formData.append('Description', description);
  formData.append('Latitude', latitude);
  formData.append('Longitude', longitude);

  return apiClient.post('/restaurantmanagement/upload_basic_info', formData);
};

const galleryUpload = (restaurantId, img1, img2, img3) => {
  const formData = new FormData();

  formData.append('Photos', img1);
  formData.append('Photos', img2);
  formData.append('Photos', img3);
  return apiClient.post(
    `/restaurantmanagement/upload_gallery_photos/${restaurantId}`,
    formData,
  );
};
const appendGalleryUpload = (images) => {
  const formData = new FormData();

  images.map((image) => {
    formData.append('Photos', image);
  });
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.post(
    `/restaurantmanagement/append_new_gallery_photos/${selectedRestaurant}`,
    formData,
  );
};

const createOfferings = (
  restaurantId,
  menuLink,
  restaurantType,
  executiveChef,
  dietaryOptions,
  beverages,
  smokingOptions,
  sanitizationAndMaintainances,
  physicalDistancings,
  protectiveEquipments,
  screenings,
  amenities,
  seatingOptions,
  diningOptions,
  otherCuisines,
) => {
  const postData = {
    menuLink,
    restaurantType,
    executiveChef,
    dietaryOptions,
    beverages,
    smokingOptions,
    sanitizationAndMaintainances,
    physicalDistancings,
    protectiveEquipments,
    screenings,
    amenities,
    seatingOptions,
    diningOptions,
    otherCuisines,
  };

  return apiClient.post(
    `/restaurantmanagement/upload_offerings/${restaurantId}`,
    postData,
  );
};

const createExperience = (
  restaurantId,
  cancellationPolicy,
  depositPerPerson,
  description,
) => {
  const payLoad = {
    cancellationPolicy,
    depositPerPerson,
    description,
  };
  return apiClient.post(
    `/restaurantmanagement/upload_experience/${restaurantId}`,
    payLoad,
  );
};

const createMenuList = (
  MenuItem,
  Description,
  Price,
  Category,
  Img,
  CategoryId,
  ModifierIds,
) => {
  const formData = new FormData();
  formData.append('MenuItem', MenuItem);
  formData.append('Description', Description);
  formData.append('Price', Price);
  formData.append('Category', Category);
  CategoryId && formData.append('CategoryId', CategoryId);
  ModifierIds && ModifierIds.map((id) => formData.append('ModifierIds', id));
  formData.append('Img', Img);
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.post(
    `/restaurantmanagement/upload_menu/${selectedRestaurant}`,
    formData,
  );
};

const updateMenuList = (
  MenuItem,
  Description,
  MealPeriod,
  Price,
  Category,
  isAvailable,
  Img,
  menuId,
  ModifierIds,
) => {
  const formData = new FormData();
  formData.append('menuItem', MenuItem);
  formData.append('description', Description);
  formData.append('mealPeriod', MealPeriod);
  formData.append('price', Price);
  formData.append('category', Category);
  formData.append('isAvailable', isAvailable);
  formData.append('Img', Img); // Assuming logo is a File or Blob object
  formData.append('menuId', menuId);
  ModifierIds && formData.append('ModifierIds', ModifierIds);
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.post(
    `/restaurantmanagement/upload_menu/${selectedRestaurant}`,
    formData,
  );
};

const createFloorPlans = (name, location, totalTables, restaurantId) => {
  const payload = {
    name,
    location,
    totalTables,
    restaurantId,
  };
  return apiClient.post(
    `/restaurantmanagement/floor_plan_with_tables/add`,
    payload,
  );
};
const createModifierCategory = (name) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    name,
  };
  return apiClient.post(`/restaurantmanagement/modifier/category/add`, payload);
};

const createGuestBook = (
  firstName,
  lastName,
  phoneNumber,
  emailAddress,
  country,
  birthday,
  graduationAnniversary,
  weddingAnniversary,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    firstName,
    lastName,
    phoneNumber,
    emailAddress,
    restaurantId: selectedRestaurant,
    country,
    birthday,
    graduationAnniversary,
    weddingAnniversary,
  };
  return apiClient.post(`restaurantmanagement/add_guestbook`, payload);
};
const createMultipleGuestBook = (array) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = array;
  return apiClient.post(
    `restaurantmanagement/bulk_insert_guestbook/${selectedRestaurant}`,
    payload,
  );
};

const createGuestTags = (name) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    name,
  };
  return apiClient.post(`restaurantmanagement/guest_tag/create`, payload);
};

const addGuestTags = (tagId, guestId) => {
  const payload = {
    tagId,
    guestId,
  };
  return apiClient.post(`restaurantmanagement/guest/tag/add`, payload);
};

const filterCrmGuests = (
  reservationDates,
  occasionsCelebrating,
  reservationStatus,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    reservationDates,
    occasionsCelebrating,
    reservationStatus,
  };
  return apiClient.post(
    `restaurantmanagement/${selectedRestaurant}/guestbook/filter`,
    payload,
  );
};

const createReservationHour = (
  dayOfWeeks,
  mealType,
  from,
  to,
  floorPlanIds,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    dayOfWeeks,
    mealType,
    from,
    to,
    floorPlanIds,
  };
  return apiClient.post(`restaurantmanagement/add_reservation_hour`, payload);
};

const createWalkin = (floorplanId, date, time, guestId, partySize) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    floorplanId,
    date,
    time,
    readHouseRules: true,
    guestId,
    partySize,
  };
  return apiClient.post(`reservation/restaurant/book_as_walkin`, payload);
};

const createWalkinNewGuest = (
  floorplanId,
  date,
  time,
  firstName,
  lastName,
  phoneNumber,
  email,
  partySize,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    floorplanId,
    pointSystemId: null,
    date,
    time,
    readHouseRules: true,
    firstName,
    lastName,
    phoneNumber,
    email,
    partySize,
    planGuestVisit: {
      occasionCelebrating: '',
      groupMemberDietaryRestriction: '',
      specialRequest: '',
    },
  };
  return apiClient.post(
    `reservation/restaurant/book_as_walkin_for_fresh_guest`,
    payload,
  );
};

const createEvents = (
  IsTicketed,
  EventName,
  Description,
  EventDate,
  EventTime,
  EventImage,
  DurationFrom,
  DurationTo,
  BookingBuffer,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    RestaurantId: selectedRestaurant,
    IsTicketed: IsTicketed === 'Yes' ? true : false,
    EventName,
    Description,
    EventDate,
    RecurringDays: 0,
    EventTime,
    EventImage,
    DurationFrom,
    DurationTo,
    BookingBuffer,
  };
  const formData = buildSafeFormData(payload);

  return apiClient.post(`restaurantevent/create`, formData);
};
const createRecurringEvents = (
  IsTicketed,
  EventName,
  Description,
  RecurringDays,
  EventTime,
  EventImage,
  DurationFrom,
  DurationTo,
  BookingBuffer,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    RestaurantId: selectedRestaurant,
    IsTicketed: IsTicketed === 'Yes' ? true : false,
    EventName,
    Description,
    EventDate: null,
    RecurringDays,
    EventTime,
    EventImage,
    DurationFrom,
    DurationTo,
    BookingBuffer,
  };
  const formData = buildSafeFormData(payload);

  return apiClient.post(`restaurantevent/create`, formData);
};

const createTicket = (
  eventId,
  ticketName,
  totalTicket,
  description,
  ticketPrice,
) => {
  const payload = {
    eventId,
    ticketName,
    totalTicket,
    description,
    ticketPrice,
  };
  return apiClient.post('restaurantevent/ticket/create', payload);
};

const createNewReservation = (
  restaurantId,
  floorplanId,
  date,
  time,
  guestId,
  partySize,
) => {
  const payload = {
    restaurantId,
    floorplanId,
    date,
    time,
    guestId,
    partySize,
  };
  return apiClient.post(
    '/reservation/restaurant/book_new_reservation',
    payload,
  );
};

const forgotPassword = (email, link) => {
  const payload = {
    email: email,
    resetPasswordPageLink: link,
  };
  return apiClient.post('/auth/forget_password', payload);
};

const resetPassword = (email, token, newPassword, confirmNewPassword) => {
  const payload = {
    email,
    token,
    newPassword,
    confirmNewPassword,
    isMobile: false,
  };
  return apiClient.post('/auth/reset_password', payload);
};

const addSpecialOccasion = (
  eventName,
  eventDate,
  eventTimeFrom,
  eventTimeTo,
  isFullyBooked,
  floorPlanIds,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId: selectedRestaurant,
    eventName,
    eventDate,
    eventTimeFrom,
    eventTimeTo,
    floorPlanIds,
    isFullyBooked,
  };

  return apiClient.post(
    `restaurantmanagement/owner/special_occasion/add`,
    payload,
  );
};

const sendSubscription = (transactionId) => {
  const payload = {
    subcriptionPlan: 1,
    transactionId: transactionId,
  };

  return apiClient.post('/subscription/add', payload);
};

const sendEmail = (
  template,
  subject,
  attachment,
  emailAddresses_Name,
  restaurantEmail,
  isFiltered,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const restaurantName = localStorage.getItem('restaurantName');
  const payload = {
    restaurantId: selectedRestaurant,
    restaurantName,
    restaurantEmail,
    isFiltered,
    template,
    subject,
    attachment,
    emailAddresses_Name,
  };

  return apiClient.post('/email/guestbook/send', payload);
};

const addMoreTables = (floorPlanId, tables) => {
  const payload = {
    floorPlanId,
    tables,
  };
  return apiClient.post(`/restaurantmanagement/tables/add`, payload);
};

const addTeamMember = (
  restaurantName,
  firstName,
  lastName,
  email,
  role,
  permissions,
) => {
  const payload = {
    restaurantName,
    firstName,
    lastName,
    email,
    role,
    permissions,
  };
  return apiClient.post('/restaurantprofile/add_team', payload);
};

const updateInternalNote = (bookingId, internalNote) => {
  return apiClient.post(`/reservation/owner/internal_note/add`, {
    bookingId,
    internalNote,
  });
};

const removeFromWaitlist = (id) => {
  return apiClient.post(`/reservationwaitlist/confirm/${id}`);
};

const createPoint = (value, from, to, rewards) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payLoad = {
    restaurantId: selectedRestaurant,
    reservationBasedPoint: {
      value,
      from,
      to,
    },
    rewards,
  };

  return apiClient.post('/pointsystem/setup', payLoad);
};

const claimPoint = (guestBookId, value, couponCode) => {
  return apiClient.post('pointsystem/restaurant/guestbook/claim', {
    guestBookId,
    value,
    couponCode,
  });
};

const createTakeout = (
  imageUrl,
  days,
  from,
  to,
  deliveries,
  taxes,
  paymentAccounts,
) => {
  const restaurantId = localStorage.getItem('restaurantID');

  const payload = {
    restaurantId,
    imageUrl,
    time: {
      days: days ?? 0,
      from,
      to,
    },
    deliveries,
    taxes,
    paymentAccounts,
  };
  return apiClient.post('/takeout/add', payload);
};

const createModifiers = (
  name,
  description,
  price,
  categoryId,
  isAvailable,
  isRequired,
) => {
  const restaurantId = localStorage.getItem('restaurantID');

  const payload = {
    name,
    description,
    price,
    categoryId,
    isAvailable,
    isRequired,
    restaurantId,
  };

  return apiClient.post(`restaurantmanagement/modifier/add`, payload);
};


const signin_thirdparty = (token) =>{
  return apiClient.post("/auth/partner/login_restaurant_owner", {
    jwtToken:token
  })
}

export const editDepositCharge = (
  depositType,
  depositAmount,
  partySizeThreshold,
  compareSize,
  appliesToTime,
  startTime,
  endTime,
  floorPlanIds,
  days,
  depositBased,
  refundIfCancelledBeforeHours,
  previewSummary,
  reservationDepositId,
) => {
  const restaurantId = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId,
    depositType,
    depositAmount,
    partySizeThreshold,
    compareSize,
    appliesToTime,
    startTime,
    endTime,
    floorPlanIds,
    days,
    depositBased,
    refundIfCancelledBeforeHours,
    previewSummary,
    reservationDepositId,
  };

  return apiClient.put(`reservationdeposit/${reservationDepositId}`, payload);
};

const createDepositCharge = (
  depositType,
  depositAmount,
  partySizeThreshold,
  compareSize,
  appliesToTime,
  startTime,
  endTime,
  floorPlanIds,
  days,
  depositBased,
  refundIfCancelledBeforeHours,
  previewSummary,
) => {
  const restaurantId = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId,
    depositType,
    depositAmount,
    partySizeThreshold,
    compareSize,
    appliesToTime,
    startTime,
    endTime,
    floorPlanIds,
    days,
    depositBased,
    refundIfCancelledBeforeHours,
    previewSummary,
  };

  return apiClient.post('reservationdeposit', payload);
};
export const deleteDepositCharge = (id) => {
  return apiClient.delete(`reservationdeposit/${id}`);
};

// ALL PUT REQUEST ======================= ******************************************************************************************************************************************************************************************
const editGalleryUpload = (
  imageID,

  img1,
) => {
  const formData = new FormData();

  formData.append('Photo', img1);

  return apiClient.put(
    `/restaurantmanagement/edit_gallery_photo/${imageID}`,
    formData,
  );
};

const updateMenu = (
  menuItem,
  description,
  price,
  category,
  categoryId,
  isAvailable,
  img,
  menuId,
) => {
  const formData = new FormData();
  formData.append('menuItem', menuItem);
  formData.append('description', description);
  formData.append('price', price);
  formData.append('category', category);
  categoryId && formData.append('CategoryId', categoryId);
  formData.append('isAvailable', isAvailable);
  formData.append('img', img);
  formData.append('menuId', menuId);
  return apiClient.put(`/restaurantmanagement/menu`, formData);
};
const updateModifier = async (
  name,
  description,
  price,
  categoryId,
  isAvailable,
  isRequired,
  id,
) => {
  const payload = {
    name,
    description,
    price,
    categoryId,
    isAvailable,
    isRequired,
    id,
  };
  return apiClient.put(`/restaurantmanagement/modifier/edit`, payload);
};

const editTable = (
  name,
  position,
  setting,
  shape,
  color,
  id,
  minSize,
  maxSize,
  type,
  point,
) => {
  const payload = {
    name,
    position,
    setting,
    shape,
    color,
    id,
    minSize,
    maxSize,
    type,
    point,
  };
  return apiClient.put(`/restaurantmanagement/table/edit`, payload);
};

const editGuestInfo = (
  guestId,
  firstName,
  lastName,
  phoneNumber,
  emailAddress,
  country,
) => {
  const payload = {
    firstName,
    lastName,
    phoneNumber,
    emailAddress,
    country,
  };

  return apiClient.put(
    `/restaurantmanagement/edit/guestbook_contact_info/${guestId}`,
    payload,
  );
};

const editBasicInfo = (
  restaurantName,
  adminFullName,
  emailAddress,
  restaurantWebsite,
  phoneNumber,
  lga,
  state,
  address,
  latitude,
  longitude,
  averageCost,
) => {
  const payload = {
    restaurantName,
    adminFullName,
    emailAddress,
    restaurantWebsite,
    phoneNumber,
    lga,
    state,
    address,
    latitude,
    longitude,
    averageCost,
  };
  const selectedRestaurant = localStorage.getItem('restaurantID');
  return apiClient.put(
    `restaurantmanagement/edit/basic_info/${selectedRestaurant}`,
    payload,
  );
};

const editBasicInfoDescription = (description) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    description,
  };
  return apiClient.put(
    `restaurantmanagement/edit/description/${selectedRestaurant}`,
    payload,
  );
};
const editBasicInfoLogo = (logo) => {
  const formData = new FormData();
  const selectedRestaurant = localStorage.getItem('restaurantID');
  formData.append('Logo', logo);

  return apiClient.put(
    `restaurantmanagement/edit/logo/${selectedRestaurant}`,
    formData,
  );
};

const editOfferings = (
  id,
  menulink,
  executiveChef,
  dietaryOptions,
  beverages,
) => {
  const payload = {
    menulink,
    executiveChef,
    dietaryOptions,
    beverages,
  };
  return apiClient.put(`restaurantmanagement/edit/offerings/${id}`, payload);
};
const editCancellationPolicy = (
  experienceId,
  cancellationPolicy,
  depositPerPerson,
  HouseRules,
  isEdit,
) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    experienceId,
    restaurantId: isEdit ? null : selectedRestaurant,
    cancellationPolicy,
    depositPerPerson,
    HouseRules,
  };
  return apiClient.put(`restaurantmanagement/edit/experience`, payload);
};

const changeBookingStatus = (id, status, isEvent) => {
  const payload = {
    bookingId: id,
    status: status,
  };
  return apiClient.put(
    isEvent
      ? '/restaurantevent/change_booking_status'
      : `reservation/owner/change_booking_status`,
    payload,
  );
};

const editDining = (
  offeringsId,
  restaurantType,
  parkingOption,
  dressCode,
  amenities,
  smokingOptions,
  otherCuisines,
) => {
  const payload = {
    offeringsId,
    restaurantType,
    parkingOption,
    dressCode,
    amenities,
    smokingOptions,
    otherCuisines,
  };
  const selectedRestaurant = localStorage.getItem('restaurantID');

  return apiClient.put(
    `restaurantmanagement/edit/dining_experience/restaurant/${selectedRestaurant}/offering/${offeringsId}`,
    payload,
  );
};
const editSafetyPrecautions = (
  offeringsId,
  sanitizationAndMaintainances,
  physicalDistancings,
  protectiveEquipments,
  screenings,
) => {
  const payload = {
    offeringsId,
    sanitizationAndMaintainances,
    physicalDistancings,
    protectiveEquipments,
    screenings,
  };

  return apiClient.put(
    `restaurantmanagement/edit/safety_preacautions/${offeringsId}`,
    payload,
  );
};

const editTicket = (
  ticketName,
  totalTicket,
  description,
  ticketPrice,
  ticketId,
) => {
  const payload = {
    ticketName,
    totalTicket,
    description,
    ticketPrice,
    ticketId,
  };
  return apiClient.put('/restaurantevent/ticket/edit', { payload });
};

const editReservationHour = (
  dayOfWeeks,
  mealType,
  from,
  to,
  floorPlanIds,
  id,
) => {
  const payload = {
    dayOfWeeks,
    mealType,
    from,
    to,
    floorPlanIds,
    id,
  };
  return apiClient.put(`restaurantmanagement/edit_reservation_hour`, payload);
};

const editOccasion = (
  id,
  eventName,
  eventDate,
  eventTimeFrom,
  eventTimeTo,
  floorPlanIds,
  isFullyBooked,
) => {
  const payload = {
    id,
    eventName,
    eventDate,
    eventTimeFrom,
    eventTimeTo,
    floorPlanIds,
    isFullyBooked,
  };
  return apiClient.put(
    `restaurantmanagement/owner/special_occasion/edit`,
    payload,
  );
};

const editEvent = (
  EventId,
  IsActive,
  IsTicketed,
  EventName,
  Description,
  EventDate,
  RecurringDays,
  EventTime,
  EventImage,
  DurationFrom,
  DurationTo,
  BookingBuffer,
) => {
  const payload = {
    IsTicketed,
    EventId,
    IsActive,
    EventName,
    Description,
    EventDate,
    RecurringDays: RecurringDays > 0 ? RecurringDays : null,
    EventTime,
    EventImage,
    DurationFrom,
    DurationTo,
    BookingBuffer,
  };
  const formData = buildSafeFormData(payload);

  return apiClient.put(`/restaurantevent/edit`, formData);
};

const editFloorPlan = (floorId, name, location, totalTables, restaurantId) => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const payload = {
    floorId,
    name,
    location,
    totalTables,
    restaurantId: selectedRestaurant,
  };

  return apiClient.put(
    `/restaurantmanagement/floor_plan_with_tables/edit`,
    payload,
  );
};

const changeReservationTable = (bookingId, tableId) => {
  const payload = {
    bookingId,
    tableId,
  };
  return apiClient.put('/reservation/owner/change_booking_table', payload);
};

const editMemberPermissions = (teamMemberId, permissions) => {
  return apiClient.put('/restaurantprofile/edit_team', {
    teamMemberId,
    permissions,
  });
};

const confirmReservation = (id) => {
  return apiClient.put(`/reservation/owner/confirm_reservation/${id}`);
};

const changePassword = (currentPassword, newPassword, confirmPassword) => {
  const payload = {
    currentPassword,
    newPassword,
    confirmPassword,
  };

  return apiClient.put('/auth/change_password', payload);
};

const manageReservation = (
  reservationId,
  partySize,
  date,
  time,
  internalNote,
  FloorplanId,
) => {
  const payload = {
    reservationId,
    partySize,
    date,
    time,
    internalNote,
    FloorplanId,
  };
  return apiClient.put('/reservation/owner/manage', payload);
};

const updateInternalNoteGuest = (guestId, note) => {
  return apiClient.put(
    `/restaurantmanagement/edit/guestbook_internal_note/${guestId}`,
    {
      note,
    },
  );
};

const editPointSystem = (value, from, to, id, name) => {
  return apiClient.put('/pointsystem', { value, from, to, id, name });
};

const updateMenuAvailable = (menuId, isAvailable) => {
  return apiClient.put(`/restaurantmanagement/menu/availability/change`, {
    menuId,
    isAvailable,
  });
};

const updateSetup = (
  imageUrl,
  takeoutTimeId,
  days,
  from,
  to,
  deliveries,
  taxes,
  paymentAccounts,
) => {
  const restaurantId = localStorage.getItem('restaurantID');
  const payload = {
    restaurantId,
    imageUrl,
    time: {
      takeoutTimeId,
      days,
      from,
      to,
    },
    deliveries,
    taxes,
    paymentAccounts,
  };
  return apiClient.put(`/takeout/update`, payload);
};

const updatePaymentStatus = (orderId, status) => {
  return apiClient.put(`/takeoutorder/payment_status/change`, {
    orderId,
    status,
  });
};

const updateDeliveryStatus = (orderId, status) => {
  return apiClient.put('/takeoutorder/pack/delivery_status/change', {
    orderId,
    status,
  });
};

// ALL DELETE REQUEST ======================= ******************************************************************************************************************************************************************************************

const guestUnTag = (tagId, guestId) => {
  return apiClient.delete(
    `restaurantmanagement/guest/${guestId}/tag/${tagId}/remove`,
  );
};
const guestDeleteTag = (tagId) => {
  return apiClient.delete(`restaurantmanagement/guest_tag/delete/${tagId}`);
};

const deleteReservationHours = (id) => {
  return apiClient.delete(`restaurantmanagement/delete_reservation_hour/${id}`);
};

const deleteTables = (ids) => {
  return apiClient.delete(`restaurantmanagement/table/delete_many/${ids}`);
};
const deleteSingleTable = (id) => {
  return apiClient.delete(`restaurantmanagement/table/delete/${id}`);
};

const deleteEvent = (EventId) => {
  return apiClient.delete(`restaurantevent/delete/${EventId}`);
};
const deleteTicket = (TicketId) => {
  return apiClient.delete(`restaurantevent/ticket/delete/${TicketId}`);
};

const deleteRestaurant = (id) => {
  return apiClient.delete(`restaurantmanagement/restaurant/${id}`);
};

const deleteGuest = (id) => {
  return apiClient.delete(`restaurantmanagement/delete_guest/${id}`);
};

const deleteSpecialHour = (id) => {
  return apiClient.delete(
    `/restaurantmanagement/owner/special_occasion/delete/${id}`,
  );
};

const deleteFloorplan = (id) => {
  return apiClient.delete(`/restaurantmanagement/floor_plan/delete/${id}`);
};

const deleteTeamMember = (id) => {
  return apiClient.delete(`/restaurantprofile/delete_team/${id}`);
};

const deleteMember = (id) => {
  return apiClient.delete(`/restaurantprofile/delete_team/${id}`);
};

const deleteWaitlist = (id) => {
  return apiClient.delete(`/reservationwaitlist/delete/${id}`);
};

const deleteReward = (id) => {
  return apiClient.delete(`/pointsystem/reward_price${id}`);
};

const deletePointSystem = (id) => {
  return apiClient.delete(`/pointsystem/${id}`);
};

const deleteMenu = (id) => {
  return apiClient.delete(`/restaurantmanagement/menu/${id}`);
};
const deleteModifier = (id) => {
  return apiClient.delete(
    `/restaurantmanagement/modifier/delete/?modifierId=${id}`,
  );
};

const deleteGalleryPhotos = (id) => {
  return apiClient.delete(`restaurantmanagement/delete_gallery_photo/${id}`);
};

const deleteCategory = (id) => {
  return apiClient.delete(`restaurantmanagement/menu/category/${id}`);
};



// Export all the API functions
export {
  getAllRestuarants,
  getDashboardOverview,
  getDashboardOverviewValue,
  getDashboardOverviewAnalysis,
  getDashboadTables,
  createBasicInfo,
  createOfferings,
  createExperience,
  getRestuarentProfile,
  galleryUpload,
  getBasicInfo,
  getOfferings,
  getGallery,
  getMenuList,
  createMenuList,
  createFloorPlans,
  getFloorPlan,
  getSingleFloorPlan,
  editTable,
  createGuestBook,
  getGuestBook,
  getReservations,
  createReservationHour,
  getReservationHours,
  deleteReservationHours,
  editBasicInfo,
  editBasicInfoDescription,
  editBasicInfoLogo,
  editOfferings,
  deleteTables,
  deleteSingleTable,
  changeBookingStatus,
  editGalleryUpload,
  appendGalleryUpload,
  searchGuestBook,
  deleteGalleryPhotos,
  createWalkin,
  editDining,
  editSafetyPrecautions,
  createEvents,
  createRecurringEvents,
  getEvent,
  deleteEvent,
  createTicket,
  getAllTickets,
  deleteTicket,
  deleteRestaurant,
  editTicket,
  findUserByEmail,
  getOpeningHours,
  createNewReservation,
  getReservationNotes,
  forgotPassword,
  resetPassword,
  deleteGuest,
  getGuestAnalysis,
  addSpecialOccasion,
  getAllSpecialOccasion,
  editReservationHour,
  editOccasion,
  deleteSpecialHour,
  editEvent,
  editCancellationPolicy,
  sendSubscription,
  sendEmail,
  deleteFloorplan,
  editFloorPlan,
  addMoreTables,
  getAdvancedReportData,
  getRatingsReport,
  getMembers,
  getPermissions,
  addTeamMember,
  deleteTeamMember,
  changeReservationTable,
  getMemberPermision,
  editMemberPermissions,
  deleteMember,
  confirmReservation,
  changePassword,
  getReservationReport,
  getExperienceReport,
  getExperienceSold,
  manageReservation,
  getDashboardReviews,
  getAdvancedReservationTables,
  updateInternalNote,
  getReservationWaitlist,
  removeFromWaitlist,
  getSeatingArea,
  deleteWaitlist,
  getPoints,
  createPoint,
  updateInternalNoteGuest,
  createMultipleGuestBook,
  filterCrmGuests,
  getPointGuestList,
  createWalkinNewGuest,
  editGuestInfo,
  getGuestTags,
  createGuestTags,
  addGuestTags,
  guestDeleteTag,
  guestUnTag,
  getTopCustomers,
  getRedemtionCustomer,
  claimPoint,
  deletePointSystem,
  getPointSystemDetails,
  editPointSystem,
  deleteReward,
  getLocalization,
  getImageUrl,
  createTakeout,
  getTakeOut,
  updateMenuAvailable,
  getTakeoutOverview,
  updateDeliveryStatus,
  getOrderDetails,
  getDeliveryStatus,
  updatePaymentStatus,
  updateSetup,
  updateMenuList,
  deleteMenu,
  getMenuCategories,
  getModifierCategories,
  updateMenu,
  deleteCategory,
  createModifiers,
  getModifiers,
  updateModifier,
  deleteModifier,
  signin_thirdparty,
  createModifierCategory,
  createDepositCharge,
  getDepositCharge,
};
