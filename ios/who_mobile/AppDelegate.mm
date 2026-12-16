/**
 * Copyright (c) 2015-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>

#if __has_include(<React-RCTAppDelegate/RCTReactNativeFactory.h>)
#import <React-RCTAppDelegate/RCTDefaultReactNativeFactoryDelegate.h>
#import <React-RCTAppDelegate/RCTReactNativeFactory.h>
#else
#import <React/RCTDefaultReactNativeFactoryDelegate.h>
#import <React/RCTReactNativeFactory.h>
#endif
#import <ReactAppDependencyProvider/RCTAppDependencyProvider.h>

#import "APNSEventEmitter.h"
#import "APNSEventManager.h"

#import <UserNotifications/UserNotifications.h>
#import <Parse.h>

@interface ReactNativeDelegate : RCTDefaultReactNativeFactoryDelegate
@end

@implementation ReactNativeDelegate

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}

- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

@end

@interface AppDelegate () <UNUserNotificationCenterDelegate>
@property (nonatomic, strong) NSMutableArray *queuedNotifications;
@property (nonatomic, strong) ReactNativeDelegate *reactNativeDelegate;
@property (nonatomic, strong) RCTReactNativeFactory *reactNativeFactory;
@property (nonatomic, copy) NSDictionary *launchOptions;
@property (nonatomic, strong) UIViewController *reactRootViewController;
@end

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.queuedNotifications = [NSMutableArray array];

  [self registerForRemoteNotifications:[UIApplication sharedApplication]];

  ParseClientConfiguration *config = [ParseClientConfiguration configurationWithBlock:^(id<ParseMutableClientConfiguration>  _Nonnull configuration) {
    configuration.clientKey = @"KlYddh2OdVycHuVBhXv2";
    configuration.applicationId = @"b61f5946-1af3-4e07-9986-9ffd1e36ae93";
    configuration.server = @"http://whoapicd.clarisoft.com:1337/api";
  }];
  [Parse initializeWithConfiguration:config];
  NSDictionary *notification = [launchOptions objectForKey:UIApplicationLaunchOptionsRemoteNotificationKey];
  if (notification) {
    [self application:application didReceiveRemoteNotification:notification];
  }

  ReactNativeDelegate *delegate = [ReactNativeDelegate new];
  RCTReactNativeFactory *factory = [[RCTReactNativeFactory alloc] initWithDelegate:delegate];
  delegate.dependencyProvider = [RCTAppDependencyProvider new];

  self.reactNativeDelegate = delegate;
  self.reactNativeFactory = factory;
  self.launchOptions = launchOptions;

  // The window and React Native root view are created in SceneDelegate
  // (UIScene lifecycle, required when building with the iOS 27 SDK).
  return YES;
}

- (void)startReactNativeInWindow:(UIWindow *)window
{
  self.window = window;

  if (self.reactRootViewController) {
    // The scene was discarded and reconnected: reuse the running React Native app.
    window.rootViewController = self.reactRootViewController;
    [window makeKeyAndVisible];
    return;
  }

  [self.reactNativeFactory startReactNativeWithModuleName:@"who_mobile"
                                                 inWindow:window
                                            launchOptions:self.launchOptions];
  self.reactRootViewController = window.rootViewController;
}

- (void)registerForRemoteNotifications:(UIApplication *)application {
  UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
  center.delegate = self;
  [center requestAuthorizationWithOptions:(UNAuthorizationOptionSound | UNAuthorizationOptionAlert | UNAuthorizationOptionBadge)
                        completionHandler:^(BOOL granted, NSError * _Nullable error) {
                          if (!error) {
                            dispatch_async(dispatch_get_main_queue(), ^{
                              [[UIApplication sharedApplication] registerForRemoteNotifications];
                            });
                          }
                        }];
}

- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken {

  [[PFInstallation currentInstallation] setDeviceTokenFromData:deviceToken];
  [[PFInstallation currentInstallation] saveEventually:^(BOOL succeeded, NSError * _Nullable error) {
  }];
}

- (void)userNotificationCenter:(UNUserNotificationCenter *)center willPresentNotification:(UNNotification *)notification withCompletionHandler:(void (^)(UNNotificationPresentationOptions))completionHandler {
  if (self.reactAppLoaded) {
    [[APNSEventManager sharedInstance] dispatch:@"onPushReceived" body:notification.request.content.userInfo];
  } else {
    // queue notification to be send after react app is loaded
    [self.queuedNotifications addObject:notification.request.content.userInfo];
  }
  // Same as before (no banner while the app is in the foreground); iOS expects the handler to be called
  completionHandler(UNNotificationPresentationOptionNone);
}

- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler {
  [self application:application didReceiveRemoteNotification:userInfo];
  // iOS throttles background pushes (the remote wipe relies on them) for apps that never call this
  completionHandler(UIBackgroundFetchResultNewData);
}

- (void)setReactAppLoaded:(BOOL)reactAppLoaded {
  _reactAppLoaded = YES;
  // fire queued notifications;
  [self.queuedNotifications enumerateObjectsUsingBlock:^(NSDictionary *notification, NSUInteger idx, BOOL * _Nonnull stop) {
    [[APNSEventManager sharedInstance] dispatch:@"onPushReceived" body:notification];
  }];
  [self.queuedNotifications removeAllObjects];
}

- (void)userNotificationCenter:(UNUserNotificationCenter *)center didReceiveNotificationResponse:(UNNotificationResponse *)response withCompletionHandler:(void (^)(void))completionHandler {

  if (completionHandler) {
    completionHandler();
  }
}

- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error {
  if (error.code == 3010) {

  } else {
    // show some alert or otherwise handle the failure to register.

  }
}

- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo {
  if (self.reactAppLoaded) {
    [[APNSEventManager sharedInstance] dispatch:@"onPushReceived" body:userInfo];
  } else {
    // queue notification to be send after react app is loaded
    [self.queuedNotifications addObject:userInfo];
  }
}

@end

@implementation SceneDelegate

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)connectionOptions
{
  if (![scene isKindOfClass:[UIWindowScene class]]) {
    return;
  }

  UIWindow *window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  self.window = window;

  AppDelegate *appDelegate = (AppDelegate *)[UIApplication sharedApplication].delegate;
  [appDelegate startReactNativeInWindow:window];
}

@end
