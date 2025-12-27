'use client';

import { useState, useEffect } from 'react';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [prevTime, setPrevTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      let newTimeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }

      return newTimeLeft;
    };

    const timer = setTimeout(() => {
      setPrevTime(timeLeft);
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  }, [targetDate, timeLeft]);

  const formatNumber = (num) => {
    return num !== undefined ? String(num).padStart(2, '0') : '00';
  };

  const TimeBlock = ({ value, prevValue, label }) => {
    const currentStr = formatNumber(value);
    const prevStr = formatNumber(prevValue);

    return (
      <div className="time-block">
        <div className="time-digits">
          <div className={`digit ${currentStr[0] !== prevStr[0] ? 'flip-digit' : ''}`}>
            {currentStr[0]}
          </div>
          <div className={`digit ${currentStr[1] !== prevStr[1] ? 'flip-digit' : ''}`}>
            {currentStr[1]}
          </div>
        </div>
        <div className="time-label-new">{label}</div>
      </div>
    );
  };

  return (
    <div className="countdown-wrapper-new">
      <div className="countdown-container-new">
        <TimeBlock value={timeLeft.days} prevValue={prevTime.days} label="DAYS" />
        <span className="separator-new">:</span>
        <TimeBlock value={timeLeft.hours} prevValue={prevTime.hours} label="HOURS" />
        <span className="separator-new">:</span>
        <TimeBlock value={timeLeft.minutes} prevValue={prevTime.minutes} label="MINUTES" />
        <span className="separator-new">:</span>
        <TimeBlock value={timeLeft.seconds} prevValue={prevTime.seconds} label="SECONDS" />
      </div>
    </div>
  );
}
