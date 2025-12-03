import React from 'react';
import { useNavigate } from 'react-router-dom';

const ReservationCard = ({
  title,
  color,
  values,
  tag,
  flag,
  clock,
  typeKey,
  onCardClick,
  isLoading,
  showSeeMore,
}) => {
  const navigate = useNavigate();
  const data = values?.[typeKey] || [];

  const handleClick = () => {
    if (data.length > 0 && onCardClick) {
      onCardClick(data);
    }
  };

  return (
    <div
      className="pl-1 pt-1 h-[135px] rounded-[10px]"
      style={{ backgroundColor: `${color}b7` }}
    >
      <div
        onClick={handleClick}
        className="p-5 h-[150px] flex items-center justify-between rounded-[10px] box-border"
        style={{
          backgroundColor: color,
          cursor: data.length > 0 ? 'pointer' : 'not-allowed',
        }}
      >
        <div className="w-full">
          <p className="text-white text-[14px] font-medium font-[optima]">
            {title}
          </p>

          {!data || data.length === 0 ? (
            <>
              {isLoading ? (
                <span className="loader2"></span>
              ) : (
                <p className="text-[#ccc] text-[12px] mt-1">
                  No {title.toLowerCase()} available
                </p>
              )}
            </>
          ) : (
            <div className="" style={{ marginTop: '-15px' }}>
              <div className="flex items-center gap-1">
                <img src={tag} width={13} />
                <p className="text-white text-[10px] font-normal">
                  {data[0]?.bookingUserDetails?.Name}
                </p>
              </div>

              <div className="flex items-center gap-1 ">
                <img src={flag} width={12} />
                <p className="text-white text-[10px] font-normal">
                  {data[0]?.TableName}
                </p>
              </div>

              <div className="flex items-center justify-between w-full ">
                <div className="flex items-center gap-1">
                  <img src={clock} width={12} />
                  <p className="text-white text-[10px] font-normal">
                    {data[0]?.BookingTime}
                  </p>
                </div>
                {showSeeMore && (
                  <p className="text-white text-[10px] underline cursor-pointer">
                    See more
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationCard;
