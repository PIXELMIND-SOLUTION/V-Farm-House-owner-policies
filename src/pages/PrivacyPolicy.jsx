import React from "react";
import {
  Shield,
  Lock,
  Eye,
  Database,
  Trash2,
  AlertCircle,
  MapPin,
  Mail,
  Bell,
  Home,
  Image,
  DollarSign,
  ListChecks,
  Calendar,
  UserCheck,
  Building,
  Award,
  FileText,
  CheckCircle,
  AlertTriangle,
  Scale,
  Clock,
  CreditCard,
  UserX,
  Phone,
  Globe,
  PenTool,
  Upload,
  Navigation,
  TrendingUp,
  Users,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  Key,
  AtSign,
  Fingerprint,
  Server,
  Cloud,
  BarChart,
  Activity,
  Zap,
  Heart,
  ShieldCheck,
  Verified,
  Crown,
  Sparkles,
  Headphones,
  BookOpen,
  HelpCircle,
  Info,
  XCircle,
  AlertOctagon,
  Flag,
  ThumbsUp,
  ThumbsDown,
  Smartphone,
  Wifi,
  Battery,
  Cpu,
  HardDrive,
  LockKeyhole,
  KeyRound,
  UserRound,
  Building2,
  LocateFixed,
  Navigation2,
  Compass,
  MapPinned,
  Store,
  Hotel,
  Tent,
  TreePine,
  Mountain,
  Waves,
  Coffee,
  Utensils,
  WashingMachine,
  Fan,
  Thermometer,
  Tv,
  WifiIcon,
  Car,
  ParkingCircle,
  Dumbbell,
  Sparkle,
  Sun,
  Moon,
  CloudRain,
  Wind,
  Droplets,
  ThermometerSun,
  Umbrella,
  CloudSnow,
  CloudLightning,
  Sunrise,
  Sunset,
  Cloudy,
  Haze,
  Tornado,
  Flame,
  Leaf,
  Recycle,
  Sprout,
  TreeDeciduous,
  Flower2,
  Bird,
  Fish,
  Dog,
  Cat,
  Rabbit,
  Turtle,
  Bug,
  Antenna,
  Radio,
  Podcast,
  Music,
  Mic,
  HeadphonesIcon,
  Speaker,
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Shuffle,
  Repeat,
  Disc,
  RadioTower,
  Satellite,
  WifiOff,
  Bluetooth,
  Usb,
  Plug,
  BatteryCharging,
  BatteryFull,
  BatteryLow,
  BatteryMedium,
  BatteryWarning,
  ZapOff,
  ZapIcon,
  Lightbulb,
  LightbulbOff,
  FlameKindling,
  FanIcon,
  AirVent,
  WindIcon,
  Droplet,
  DropletsIcon,
  ThermometerIcon,
  ThermometerSnowflake,
  ThermometerSunIcon,
  SunIcon,
  MoonIcon,
  CloudIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudLightningIcon,
  CloudyIcon,
  HazeIcon,
  TornadoIcon,
  FlameIcon,
  LeafIcon,
  RecycleIcon,
  SproutIcon,
  TreeDeciduousIcon,
  Flower2Icon,
  BirdIcon,
  FishIcon,
  DogIcon,
  CatIcon,
  RabbitIcon,
  TurtleIcon,
  BugIcon,
  AntennaIcon,
  RadioIcon,
  PodcastIcon,
  MusicIcon,
  MicIcon,
  HeadphonesIcon as HeadphonesIcon2,
  SpeakerIcon,
  Volume2Icon,
  VolumeXIcon,
  PlayIcon,
  PauseIcon,
  SkipForwardIcon,
  SkipBackIcon,
  ShuffleIcon,
  RepeatIcon,
  DiscIcon,
  RadioTowerIcon,
  SatelliteIcon,
  WifiOffIcon,
  BluetoothIcon,
  UsbIcon,
  PlugIcon,
  BatteryChargingIcon,
  BatteryFullIcon,
  BatteryLowIcon,
  BatteryMediumIcon,
  BatteryWarningIcon,
  ZapOffIcon,
  ZapIcon as ZapIcon2,
  LightbulbIcon,
  LightbulbOffIcon,
  FlameKindlingIcon,
  FanIcon as FanIcon2,
  AirVentIcon,
  WindIcon as WindIcon2,
  DropletIcon,
  DropletsIcon as DropletsIcon2,
  ThermometerIcon as ThermometerIcon2,
  ThermometerSnowflakeIcon,
  ThermometerSunIcon as ThermometerSunIcon2,
  SunIcon as SunIcon2,
  MoonIcon as MoonIcon2,
  CloudIcon as CloudIcon2,
  CloudRainIcon as CloudRainIcon2,
  CloudSnowIcon as CloudSnowIcon2,
  CloudLightningIcon as CloudLightningIcon2,
  CloudyIcon as CloudyIcon2,
  HazeIcon as HazeIcon2,
  TornadoIcon as TornadoIcon2,
} from "lucide-react";

// ============================================
// PRIVACY POLICY FOR V FARM OWNER APP
// ============================================

const OwnerPrivacyPolicy = () => {
  const ownerInfoPoints = [
    {
      icon: <Home className="w-5 h-5" />,
      text: "Farmhouse/Property Name",
      desc: "The unique name of your farmhouse or homestay listing"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      text: "Email Address",
      desc: "For account verification, login credentials, and communications"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      text: "Full Address",
      desc: "Physical location of your property for guest navigation"
    },
    {
      icon: <Image className="w-5 h-5" />,
      text: "Farmhouse Images",
      desc: "Photos showcasing your property to potential guests"
    },
    {
      icon: <Navigation className="w-5 h-5" />,
      text: "Latitude & Longitude",
      desc: "Exact GPS coordinates for accurate map placement"
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      text: "Price per Day",
      desc: "Your daily rental rate for the property"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      text: "Property Description",
      desc: "Detailed information about your farmhouse/homestay"
    },
    {
      icon: <ListChecks className="w-5 h-5" />,
      text: "Amenities",
      desc: "Facilities and features available at your property"
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      text: "Booking Type",
      desc: "Whole property, per room, or other booking arrangements"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center">
            <Shield className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            V Farm Owner App - Privacy Policy
          </h1>
          <p className="text-gray-600 mb-2">
            Last Updated: January 2026
          </p>
          <p className="text-gray-500 text-sm">
            For Property Owners & Homestay Operators
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full">
            <Building className="w-4 h-4 text-emerald-700" />
            <span className="text-sm font-medium text-emerald-800">
              Operated by VARAHI AUTOMOTIVES AND TRAVELS
            </span>
          </div>
        </div>

        {/* Policy Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-emerald-100 overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Introduction */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <Info className="w-6 h-6 text-emerald-600" />
                <h2 className="text-2xl font-bold text-gray-900">Welcome to V Farm Owner App</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                This Privacy Policy applies specifically to <strong className="text-emerald-700">V Farm Owner App</strong>, 
                operated by <strong className="text-emerald-700">VARAHI AUTOMOTIVES AND TRAVELS</strong>. 
                This app allows farmhouse and homestay owners to register, list their properties, and manage bookings. 
                We are committed to protecting your business and personal information.
              </p>
            </div>

            {/* Information Collection for Owners */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Database className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  1. Information We Collect from Property Owners
                </h2>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Registration Information:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ownerInfoPoints.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg">
                      <div className="text-emerald-600 mt-0.5">{item.icon}</div>
                      <div>
                        <p className="font-medium text-gray-900">{item.text}</p>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="p-4 bg-white border border-emerald-200 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <Building2 className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-900">Business Information</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• GST Number (if applicable)</li>
                    <li>• PAN Card for tax purposes</li>
                    <li>• Business registration certificate</li>
                    <li>• Bank account details for payouts</li>
                  </ul>
                </div>
                <div className="p-4 bg-white border border-emerald-200 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-900">Owner Identity</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Full name and contact number</li>
                    <li>• Government ID proof (Aadhaar/PAN)</li>
                    <li>• Property ownership proof</li>
                    <li>• Profile photo (optional)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Owner Data */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Settings className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  2. How We Use Your Information
                </h2>
              </div>
              <div className="space-y-4">
                {[
                  "Create and manage your property owner account",
                  "Verify your identity and property ownership",
                  "Process property listing and verification",
                  "Send login credentials to your registered email after admin approval",
                  "Display your property listing to potential guests",
                  "Process booking requests and payments",
                  "Calculate and disburse your earnings",
                  "Communicate important updates about your listing",
                  "Provide analytics about property performance",
                  "Comply with legal and tax obligations",
                  "Prevent fraud and ensure platform security",
                  "Improve owner experience and features"
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-600" />
                    </div>
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Verification Process */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Verified className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  3. Admin Verification & Property Approval
                </h2>
              </div>
              <div className="bg-emerald-50 rounded-xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <Clock className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium text-gray-900">Step 1: Registration</p>
                      <p className="text-sm text-gray-600">You submit your property details through the Owner App</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <Shield className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium text-gray-900">Step 2: Admin Review</p>
                      <p className="text-sm text-gray-600">Our admin team verifies your property information and documents</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium text-gray-900">Step 3: Approval & Go Live</p>
                      <p className="text-sm text-gray-600">Upon verification, your property becomes visible to guests</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                    <Mail className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium text-gray-900">Step 4: Credentials Sent</p>
                      <p className="text-sm text-gray-600">Login credentials are sent to your registered email address</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg border border-emerald-200">
                  <p className="text-sm text-gray-600">
                    <AlertCircle className="inline w-4 h-4 text-emerald-500 mr-1" />
                    <strong>Note:</strong> Properties that do not meet our quality standards or contain false information 
                    may be rejected. You will be notified of the decision within 3-5 business days.
                  </p>
                </div>
              </div>
            </div>

            {/* Login Credentials & Security */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Key className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  4. Login Credentials & Account Security
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-white border border-emerald-200 rounded-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <AtSign className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-900">Username</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Your registered email address serves as your username for logging into the Owner App.
                  </p>
                </div>
                <div className="p-5 bg-white border border-emerald-200 rounded-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <Lock className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-gray-900">Password</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    A secure temporary password is sent to your email after admin approval. 
                    You must change it upon first login.
                  </p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <p className="text-sm text-gray-700">
                    <strong>Security Best Practices:</strong> Never share your password with anyone. 
                    Enable two-factor authentication if available. Report any suspicious activity immediately.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Server className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  5. Data Security Measures
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: <LockKeyhole />, text: "End-to-end encryption" },
                  { icon: <Cloud />, text: "Secure cloud storage" },
                  { icon: <Fingerprint />, text: "Biometric authentication" },
                  { icon: <Activity />, text: "Real-time monitoring" },
                  { icon: <Database />, text: "Automated backups" },
                  { icon: <Shield />, text: "DDoS protection" }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-emerald-50 rounded-lg text-center">
                    <div className="flex justify-center mb-2 text-emerald-600">
                      {item.icon}
                    </div>
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Owner Rights */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  6. Your Rights as a Property Owner
                </h2>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Access Property Data", desc: "View all information we store about your property" },
                  { title: "Update Listing", desc: "Modify property details, prices, and availability anytime" },
                  { title: "Request Deletion", desc: "Remove your property listing and account data" },
                  { title: "Earnings Reports", desc: "Access detailed transaction and payout history" },
                  { title: "Consent Withdrawal", desc: "Opt-out of marketing communications" },
                  { title: "Data Portability", desc: "Export your property data in standard format" }
                ].map((right, idx) => (
                  <div key={idx} className="p-4 bg-white border border-emerald-200 rounded-lg">
                    <h3 className="font-bold text-emerald-700 mb-2">{right.title}</h3>
                    <p className="text-gray-600">{right.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payout & Financial Data */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  7. Payout & Financial Information
                </h2>
              </div>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6">
                <p className="text-gray-700 mb-4">
                  To process your earnings from bookings, we collect and store:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                    <span>Bank account details for direct transfers</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-emerald-600" />
                    <span>PAN/Tax information for TDS compliance</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-emerald-600" />
                    <span>GST details for applicable taxes</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <p className="text-sm text-gray-600">
                    <Shield className="inline w-4 h-4 text-emerald-500 mr-1" />
                    All financial data is encrypted and processed through secure payment gateways. 
                    We never store your complete bank account numbers in plain text.
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Sections */}
            <div className="space-y-8">
              {[
                {
                  title: "8. Data Retention Period",
                  content: "We retain your property and account data for as long as you maintain an active listing. After account deletion, data is retained for 5 years as per tax and legal requirements, after which it is permanently anonymized or deleted."
                },
                {
                  title: "9. Information Sharing",
                  content: "We share your property information (name, address, photos, amenities, price) with guests to facilitate bookings. Financial information is shared only with payment processors and tax authorities as required by law. We never sell your personal or business data."
                },
                {
                  title: "10. Guest Communication",
                  content: "When guests book your property, they can see your property details and contact information you've provided. You may receive guest messages through our platform. All communications are logged for safety and dispute resolution."
                },
                {
                  title: "11. Property Verification",
                  content: "We may conduct periodic verification of listed properties to ensure quality standards. This may include requesting updated photos or documents. Failure to comply may result in temporary suspension of your listing."
                },
                {
                  title: "12. Policy Updates",
                  content: "We may update this Privacy Policy periodically. Major changes will be notified via email and in-app notifications. Continued use of the Owner App after changes constitutes acceptance."
                }
              ].map((section, idx) => (
                <div key={idx} className="border-t border-emerald-100 pt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>

            {/* Contact Information */}
            <div className="mt-12 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Data Protection Officer</p>
                  <p className="font-medium text-gray-800">VARAHI AUTOMOTIVES AND TRAVELS</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-medium text-gray-800">justforfun54992@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Phone</p>
                  <p className="font-medium text-gray-800">+91 82474 02358</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Address</p>
                  <p className="font-medium text-gray-800">
                    Plot No 358, Teachers Colony, Bn Reddy Nagar<br />
                    Hyderabad Rangareddy, Telangana 500070
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Effective Date: January 1, 2026 | Version 2.0</p>
          <p className="text-xs text-gray-400 mt-2">© 2026 VARAHI AUTOMOTIVES AND TRAVELS. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default OwnerPrivacyPolicy;