import { Avatar, Box, Skeleton } from "@mui/material";
import React from "react";
import { IoMdStar } from "react-icons/io";

const ReviewCard = ({ title = "Reviews", isLoading, reviews = [], emptyIcon }) => {
  return (
    <div className="bg-bg-paper rounded-[10px] shadow-[rgba(50,50,93,0.25)_0px_30px_60px_-12px,rgba(0,0,0,0.3)_0px_18px_36px_-18px] h-[400px] mt-7">
      {/* Header */}
      <div className="p-1 bg-[#BC172F] flex items-center justify-between rounded-t-[10px] px-2 h-[60px]">
        <p className="text-white text-[14px] font-[optima]">{title}</p>
      </div>

      {/* Loading Skeletons */}
      {isLoading ? (
            <Box sx={{ p: 4 }}>
                    <Skeleton height={100} animation="wave" />
                    <Skeleton
                      height={15}
                      sx={{ mt: -2, width: '60%' }}
                      animation="wave"
                    />
                    <Skeleton height={100} animation="wave" />
                    <Skeleton
                      height={15}
                      sx={{ mt: -2, width: '75%' }}
                      animation="wave"
                    />
                  </Box>
      ) : (
        <>
          {/* Empty state */}
          {!reviews || reviews.length === 0 ? (
            <div className="p-2 h-[350px] flex flex-col items-center justify-center">
              {emptyIcon && <img src={emptyIcon} width={100} alt="empty_icon" />}
              <p className="text-[10px] text-[#717171] mt-2">
                There are no reviews currently
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-2">
              {reviews.slice(0, 3).map((review, index) => (
                <div
                  key={index}
                  className="bg-[#333333] rounded-[8px] p-1.5 box-border w-[95%] mt-2"
                >
                  {/* Header section (user info + rating) */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-x-2 ">
                       <Avatar>{review?.ProfileImage || review?.UserName?.charAt(0)}</Avatar>
                     
                      <div>
                        <p className="text-white font-medium text-[12px]">
                          {review?.UserName || "Guest"}
                        </p>
                        <p className="text-[#717171] text-[10px]" style={{marginTop:'-15px'}}>
                          {review?.MonthAndYear}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <IoMdStar className="text-[#DF8E14]" />
                        <p className="text-[10px] text-white">
                          {review?.Rating}
                        </p>
                      </div>
                      <p className="text-[10px] text-white" style={{marginTop:'-15px'}}>{review?.Time}</p>
                    </div>
                  </div>

                  {/* Comment section */}
                  <div className=" pl-5">
                    <p className="text-[12px] leading-[15px] text-white line-clamp-2">
                      {review?.Comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ReviewCard;
