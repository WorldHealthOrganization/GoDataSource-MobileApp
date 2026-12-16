/**
 * Copyright (c) 2015-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

#import <UIKit/UIKit.h>

@interface AppDelegate : UIResponder <UIApplicationDelegate>

@property (nonatomic, strong) UIWindow *window;
@property (nonatomic) BOOL reactAppLoaded;

// Called by SceneDelegate: apps built with the iOS 27 SDK must use the UIScene
// lifecycle, so the window is created per scene instead of at launch.
- (void)startReactNativeInWindow:(UIWindow *)window;

@end

@interface SceneDelegate : UIResponder <UIWindowSceneDelegate>

@property (nonatomic, strong) UIWindow *window;

@end
