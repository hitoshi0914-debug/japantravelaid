import UIKit
import Capacitor

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: "Default Configuration",
                                          sessionRole: connectingSceneSession.role)
        config.delegateClass = SceneDelegate.self
        return config
    }
}

// MARK: - ページごとの HTML を開く

/// Capacitor は拡張子のないパスをすべて最初の index.html で返す（1画面アプリ向け）。
/// このアプリはサイトのページごとの HTML（/en/medicine/ → en/medicine/index.html）を同梱しているので、そのとおりに開く。
/// Android の PagesWebViewClient.java と同じ役目。Main.storyboard の最初の画面がこのクラス。
class PagesBridgeViewController: CAPBridgeViewController {
    override func router() -> Router {
        return PagesRouter()
    }
}

struct PagesRouter: Router {
    var basePath: String = ""

    func route(for path: String) -> String {
        if path.count > 1 && URL(fileURLWithPath: path).pathExtension.isEmpty {
            let dir = path.hasSuffix("/") ? path : path + "/"
            let page = basePath + dir + "index.html"
            if FileManager.default.fileExists(atPath: page) {
                return page
            }
        }
        var fallback = CapacitorRouter()
        fallback.basePath = basePath
        return fallback.route(for: path)
    }
}
