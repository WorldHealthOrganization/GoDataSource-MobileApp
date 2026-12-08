package com.who_mobile2020

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

    override val reactHost: ReactHost by lazy {
        getDefaultReactHost(
            context = applicationContext,
            packageList =
                PackageList(this).packages.apply {
                    add(com.example.parse_receiver.ParseReceiverPackage())
                },
        )
    }

    override fun onCreate() {
        super.onCreate()
        loadReactNative(this)
        com.parse.Parse.initialize(com.parse.Parse.Configuration.Builder(this)
            .applicationId("b61f5946-1af3-4e07-9986-9ffd1e36ae93")
            .clientKey("KlYddh2OdVycHuVBhXv2")
            .server("http://whoapicd.clarisoft.com:1337/api")
            .build()
        )
        com.parse.Parse.setLogLevel(com.parse.Parse.LOG_LEVEL_DEBUG)
    }
}
