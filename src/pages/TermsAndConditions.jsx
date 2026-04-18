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

const OwnerTermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center">
            <FileText className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            V Farm Owner App - Terms & Conditions
          </h1>
          <p className="text-gray-600 mb-2">
            Last Updated: January 2026
          </p>
          <p className="text-gray-500 text-sm">
            For Property Owners & Homestay Operators
          </p>
        </div>

        {/* Terms Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-emerald-100 overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Introduction */}
            <div className="mb-10">
              <p className="text-lg text-gray-700 leading-relaxed">
                Welcome to <strong className="text-emerald-700">V Farm Owner App</strong>, operated by{" "}
                <strong className="text-emerald-700">VARAHI AUTOMOTIVES AND TRAVELS</strong>.
                These Terms & Conditions govern your use of the Owner App to register, list, and manage
                farmhouse/homestay properties. By registering as an owner, you agree to these terms.
              </p>
            </div>

            <div className="space-y-12">
              {/* 1. Owner Registration */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    1. Owner Registration Requirements
                  </h2>
                </div>
                <div className="space-y-4">
                  {[
                    "You must be at least 18 years old to register as a property owner",
                    "You must have legal ownership or authorized management rights for the property",
                    "All information provided during registration must be accurate and truthful",
                    "You agree to provide valid government ID and property ownership proof",
                    "You authorize us to verify your information through third-party services",
                    "False information may lead to immediate termination and legal action",
                    "Each property requires separate registration",
                    "You are responsible for maintaining account confidentiality",
                    "You must notify us immediately of any unauthorized account access",
                    "One owner account can manage multiple properties"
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

              {/* 2. Property Listing Information */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Home className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    2. Property Listing Requirements
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Required Information",
                      items: [
                        "Farmhouse/Property Name",
                        "Complete Address",
                        "Latitude & Longitude",
                        "Multiple Property Images",
                        "Detailed Description",
                        "Complete Amenities List",
                        "Price per Day",
                        "Booking Type"
                      ]
                    },
                    {
                      title: "Prohibited Content",
                      items: [
                        "Fake or misleading photos",
                        "False availability claims",
                        "Misrepresented amenities",
                        "Copyrighted images",
                        "Offensive descriptions",
                        "Contact information in description"
                      ]
                    }
                  ].map((section, idx) => (
                    <div key={idx} className="p-5 bg-emerald-50 rounded-xl">
                      <h3 className="font-bold text-gray-900 mb-3">{section.title}</h3>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Admin Verification Process */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    3. Admin Verification & Approval
                  </h2>
                </div>
                <div className="space-y-4">
                  {[
                    "All property registrations undergo mandatory admin verification",
                    "Verification typically takes 3-5 business days",
                    "Properties are approved based on quality, accuracy, and compliance",
                    "We reserve the right to reject any listing without explanation",
                    "Rejected listings can be resubmitted after corrections",
                    "Approved properties become 'Live' and visible to guests",
                    "Login credentials are sent to registered email only after approval",
                    "Properties may be subject to periodic reverification",
                    "False information during verification leads to permanent ban",
                    "Appeal process available for rejected listings"
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                      </div>
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <p className="text-sm text-amber-800">
                      <strong>Important:</strong> Properties with incomplete or inaccurate information will not be approved.
                      Ensure all fields (farmhouse name, email, address, images, lat/long, price, description, amenities, booking type) are correctly filled.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Login & Account Access */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Key className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    4. Login Credentials & Account Access
                  </h2>
                </div>
                <div className="space-y-4">
                  {[
                    "Username is your registered email address",
                    "Temporary password is sent after admin approval",
                    "You must change your password on first login",
                    "Keep your credentials secure and confidential",
                    "You are responsible for all activities under your account",
                    "Enable two-factor authentication for added security",
                    "Notify us immediately of unauthorized access",
                    "We are not liable for losses from compromised accounts",
                    "Account sharing is strictly prohibited",
                    "Multiple failed login attempts may lock your account"
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                      </div>
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Booking & Payment Terms */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    5. Booking & Payment Terms
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 bg-emerald-50 rounded-xl">
                    <h3 className="font-bold text-gray-900 mb-3">Booking Rules for Owners</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Accept/decline booking requests promptly
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Honor confirmed bookings
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Provide accurate availability
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Update calendar in real-time
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Respond to guest queries within 24 hours
                      </li>
                    </ul>
                  </div>
                  <div className="p-5 bg-emerald-50 rounded-xl">
                    <h3 className="font-bold text-gray-900 mb-3">Payment & Payouts</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        Platform commission deducted automatically
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        Payouts processed weekly
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        TDS applicable as per government norms
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        Minimum payout threshold applies
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-emerald-600" />
                        Chargebacks may affect future payouts
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 6. Owner Obligations */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    6. Owner Obligations & Responsibilities
                  </h2>
                </div>
                <div className="space-y-4">
                  {[
                    "Maintain property as described in listing",
                    "Ensure all amenities listed are functional",
                    "Provide clean and safe accommodation",
                    "Comply with local laws and regulations",
                    "Pay applicable taxes on earnings",
                    "Maintain proper insurance coverage",
                    "Handle guest issues promptly and professionally",
                    "Do not cancel confirmed bookings without valid reason",
                    "Refund guests as per cancellation policy",
                    "Cooperate with dispute resolution processes"
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                      </div>
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Prohibited Activities */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    7. Prohibited Activities
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Listing properties you don't own or manage",
                    "Using fake or misleading property photos",
                    "Inflating ratings or fake reviews",
                    "Charging guests outside the platform",
                    "Discrimination against guests",
                    "Unauthorized subletting",
                    "Violating guest privacy",
                    "Engaging in fraudulent activities",
                    "Harassing or threatening guests",
                    "Operating illegal activities on property"
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-emerald-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <XCircle className="w-5 h-5 text-red-500" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8. Account Suspension & Termination */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <UserX className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    8. Account Suspension & Termination
                  </h2>
                </div>
                <div className="space-y-4">
                  {[
                    "We may suspend accounts during investigation of violations",
                    "Permanent termination for severe or repeated violations",
                    "No refund of any pending payouts if terminated for fraud",
                    "Listings removed immediately upon termination",
                    "You may request account deletion at any time",
                    "Data retained as per legal requirements post-termination",
                    "Blacklisted owners cannot register again",
                    "Legal action may be pursued for financial fraud",
                    "Termination does not affect guest bookings already confirmed",
                    "Appeal process available for terminated accounts"
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-emerald-600" />
                      </div>
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 9. Liability & Indemnification */}
              <div className="border-t border-emerald-100 pt-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Scale className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    9. Liability & Indemnification
                  </h2>
                </div>
                <div className="bg-emerald-50 rounded-xl p-6">
                  <div className="space-y-4">
                    {[
                      "We act as a booking platform and are not responsible for property operations",
                      "Owners are solely responsible for guest safety and property conditions",
                      "We are not liable for any damages, injuries, or losses occurring on your property",
                      "You indemnify us against any claims arising from your property or actions",
                      "Our maximum liability is limited to the booking amount",
                      "Force majeure events exempt us from liability",
                      "We do not guarantee booking volume or revenue",
                      "You assume all risks associated with hosting guests"
                    ].map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Scale className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 10. Additional Terms */}
              <div className="border-t border-emerald-100 pt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">10. Additional Terms</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Commission Structure",
                      points: [
                        "Platform fee: 10-15% per booking",
                        "GST applicable on commission",
                        "No hidden charges",
                        "Commission deducted before payout"
                      ]
                    },
                    {
                      title: "Cancellation Policy",
                      points: [
                        "Owner cancellations penalized",
                        "Guest cancellations as per policy",
                        "Last-minute cancellations forfeit payment",
                        "Extenuating circumstances reviewed"
                      ]
                    },
                    {
                      title: "Governing Law",
                      points: [
                        "Jurisdiction: Hyderabad, Telangana",
                        "Indian laws apply",
                        "Disputes subject to local courts",
                        "English version prevails"
                      ]
                    },
                    {
                      title: "Platform Updates",
                      points: [
                        "Terms may be updated with notice",
                        "Continued use implies acceptance",
                        "Major changes notified via email",
                        "Opt-out available for changes"
                      ]
                    }
                  ].map((section, idx) => (
                    <div key={idx} className="p-5 bg-white border border-emerald-200 rounded-xl">
                      <h4 className="font-bold text-emerald-700 mb-3">{section.title}</h4>
                      <ul className="space-y-2">
                        {section.points.map((point, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-emerald-500" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="mt-12 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Owner Support</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Owner Support Email</p>
                  <p className="font-medium text-gray-800">justforfun54992@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Owner Support Phone</p>
                  <p className="font-medium text-gray-800">+91 82474 02358</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Support Hours</p>
                  <p className="font-medium text-gray-800">9 AM - 7 PM IST, Mon-Sat</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Registered Office</p>
                  <p className="font-medium text-gray-800 text-sm">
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

export default OwnerTermsAndConditions;