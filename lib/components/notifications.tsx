import React, {forwardRef} from 'react';

import {t} from '../../app/i18n';
import type {NotificationsProps} from '../../typings/hyper';
import {decorate} from '../utils/plugins';

import Notification_ from './notification';

const Notification = decorate(Notification_, 'Notification');

const openExternal = (ev: React.MouseEvent<HTMLAnchorElement>) => {
  void window.require('electron').shell.openExternal(ev.currentTarget.href);
  ev.preventDefault();
};

const Notifications = forwardRef<HTMLDivElement, NotificationsProps>((props, ref) => {
  // The release is named after its tag ("v1.2.3").
  const updateVersion = (props.updateVersion ?? '').replace(/^v/, '');
  // The version is set in bold inside the sentence, wherever the language puts it.
  const [beforeVersion, afterVersion = ''] = t('update.available', '\n').split('\n');
  const releaseUrl = props.updateReleaseUrl || `https://github.com/diillson/chatty/releases/tag/${props.updateVersion}`;
  return (
    <div className="notifications_view" ref={ref}>
      {props.customChildrenBefore}
      {props.fontShowing && (
        <Notification
          key="font"
          backgroundColor="rgba(255, 255, 255, .2)"
          text={`${props.fontSize}px`}
          userDismissable={false}
          onDismiss={props.onDismissFont}
          dismissAfter={1000}
        />
      )}

      {props.resizeShowing && (
        <Notification
          key="resize"
          backgroundColor="rgba(255, 255, 255, .2)"
          text={`${props.cols}x${props.rows}`}
          userDismissable={false}
          onDismiss={props.onDismissResize}
          dismissAfter={1000}
        />
      )}

      {props.messageShowing && (
        <Notification
          key="message"
          backgroundColor="#FE354E"
          color="#fff"
          text={props.messageText}
          onDismiss={props.onDismissMessage}
          userDismissable={props.messageDismissable}
        >
          {props.messageURL ? (
            <>
              {props.messageText} (
              <a
                style={{color: '#fff'}}
                onClick={(ev) => {
                  void window.require('electron').shell.openExternal(ev.currentTarget.href);
                  ev.preventDefault();
                }}
                href={props.messageURL}
              >
                more
              </a>
              )
            </>
          ) : null}
        </Notification>
      )}

      {props.updateShowing && (
        <Notification
          key="update"
          card
          backgroundColor="rgba(22, 22, 30, 0.94)"
          color="#ececf4"
          text={t('update.available', updateVersion)}
          dismissTitle={t('update.dismiss')}
          onDismiss={props.onDismissUpdate}
          userDismissable
        >
          <span className="update_dot" />
          <span>
            {beforeVersion}
            <b>{updateVersion}</b>
            {afterVersion}
          </span>
          {props.updateCommand ? (
            <a
              className="update_action update_command"
              title={t('update.copy')}
              onClick={() => {
                window.require('electron').clipboard.writeText(props.updateCommand!);
              }}
            >
              {props.updateCommand}
            </a>
          ) : props.updateCanInstall ? (
            <a className="update_action" onClick={props.onUpdateInstall}>
              {t('update.restart')}
            </a>
          ) : (
            <a className="update_action" onClick={openExternal} href={releaseUrl}>
              {t('update.download')}
            </a>
          )}
          {(props.updateCommand || props.updateCanInstall) && (
            <a className="update_link" onClick={openExternal} href={releaseUrl}>
              {t('update.whatsNew')}
            </a>
          )}
        </Notification>
      )}
      {props.customChildren}

      <style jsx>{`
        .notifications_view {
          position: fixed;
          bottom: 20px;
          right: 20px;
        }

        .update_dot {
          flex: none;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #18e179;
          box-shadow: 0 0 8px rgba(24, 225, 121, 0.7);
        }

        .update_action {
          flex: none;
          padding: 3px 10px;
          border-radius: 5px;
          background: #18e179;
          color: #04140b;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
        }

        .update_action:hover {
          filter: brightness(1.1);
        }

        .update_command {
          font-family: Menlo, 'DejaVu Sans Mono', Consolas, monospace;
        }

        .update_link {
          flex: none;
          color: inherit;
          opacity: 0.7;
          text-decoration: underline;
          cursor: pointer;
        }

        .update_link:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
});

Notifications.displayName = 'Notifications';

export default Notifications;
