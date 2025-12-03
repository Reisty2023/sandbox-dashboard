import { useMediaQuery, useTheme } from '@mui/material';
import NoMobile from '../Screens/NoMobile';
import SEO from '../../../Utility/SEO';
import TakeoutMenu from '../../Components/Takeout/TakeoutMenu';

const Menu = () => {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <>
      <SEO
        title="Reisty | Restaurant Menu Management"
        description="Enhance your restaurant management with Reisty’s intuitive dashboard and real-time insights."
        name="Reisty"
        type="article"
        canonicalUrl="https://restaurant.reisty.com/dashboard/menu"
      />

      {isMobile ? (
        <>
          <NoMobile />
        </>
      ) : (
        <>
          <TakeoutMenu headerName={'Menu'} />
        </>
      )}
    </>
  );
};

export default Menu;
