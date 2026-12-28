import React, {forwardRef, useEffect, useRef, useState} from 'react';

import type {NotificationProps} from '../../typings/hyper';

const Notification = forwardRef<HTMLDivElement, React.PropsWithChildren<NotificationProps>>((props, ref) => {
  const dismissTimer = useRef<NodeJS.Timeout | undefined>(undefined);
  const [dismissing, setDismissing] = useState(false);

  useEffect(() => {
    setDismissTimer();
  }, []);

  useEffect(() => {
    // if we have a timer going and the notification text
    // changed we reset the timer
    resetDismissTimer();
    setDismissing(false);
  }, [props.text]);

  const handleDismiss = () => {
    setDismissing(true);
  };

  const onElement = (el: HTMLDivElement | null) => {
    if (el) {
      el.addEventListener('webkitTransitionEnd', () => {
        if (dismissing) {
          props.onDismiss();
        }
      });
      const {backgroundColor} = props;
      if (backgroundColor) {
        el.style.setProperty('background-color', backgroundColor, 'important');
      }

      if (ref) {
        if (typeof ref === 'function') ref(el);
        else ref.current = el;
      }
    }
  };

  const setDismissTimer = () => {
    if (typeof props.dismissAfter === 'number') {
      dismissTimer.current = setTimeout(() => {
        handleDismiss();
      }, props.dismissAfter);
    }
  };

  const resetDismissTimer = () => {
    clearTimeout(dismissTimer.current);
    setDismissTimer();
  };

  useEffect(() => {
    return () => {
      clearTimeout(dismissTimer.current);
    };
  }, []);

  const {backgroundColor, color} = props;
  const opacity = dismissing ? 0 : 1;
  return (
    <div
      ref={onElement}
      style={{opacity, backgroundColor, color}}
      className={`notification_indicator${props.card ? ' notification_card' : ''}`}
    >
      {props.customChildrenBefore}
      {props.children || props.text}
      {props.userDismissable ? (
        <a
          className="notification_dismissLink"
          title={props.dismissTitle}
          onClick={handleDismiss}
          style={{color: props.userDismissColor}}
        >
          {props.card ? '✕' : '[x]'}
        </a>
      ) : null}
      {props.customChildren}

      <style jsx>{`
        .notification_indicator {
          display: inline-block;
          cursor: default;
          -webkit-user-select: none;
          background: rgba(255, 255, 255, 0.2);
          padding: 8px 14px 9px;
          margin-left: 10px;
          transition: 150ms opacity ease;
          color: #fff;
          font-size: 12px;
          font-family:
            -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans',
            'Droid Sans', 'Helvetica Neue', sans-serif;
        }

        .notification_card {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          max-width: 100%;
          box-sizing: border-box;
          padding: 7px 12px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 8px;
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(10px);
        }

        .notification_card .notification_dismissLink {
          left: 0;
          opacity: 0.6;
          font-weight: 400;
        }

        .notification_card .notification_dismissLink:hover {
          opacity: 1;
          font-weight: 400;
        }

        .notification_dismissLink {
          position: relative;
          left: 4px;
          cursor: pointer;
          font-weight: 600;
          color: currentColor;
          transition: font-weight 0.1s ease-in-out;
        }

        .notification_dismissLink:hover,
        .notification_dismissLink:focus {
          font-weight: 900;
        }
      `}</style>
    </div>
  );
});

Notification.displayName = 'Notification';

export default Notification;
