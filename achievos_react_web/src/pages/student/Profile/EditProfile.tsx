
// import { createElement, useEffect, useRef, useState } from "react";

// const Platform = { OS: "web" };
// const StyleSheet = { create: <T extends Record<string, any>>(styles: T): T => styles };
// const flattenStyle = (style: any): any =>
//   Array.isArray(style)
//     ? style.reduce((result, item) => ({ ...result, ...flattenStyle(item) }), {})
//     : style || {};
// const View: any = ({ style, ...props }: any) =>
//   createElement("div", { ...props, style: flattenStyle(style) });
// const Text: any = ({ style, ...props }: any) =>
//   createElement("div", { ...props, style: flattenStyle(style) });
// const Image: any = ({ source, style, ...props }: any) =>
//   createElement("img", { ...props, src: source?.uri, style: flattenStyle(style) });
// const TextInput: any = ({
//   style,
//   onChangeText,
//   multiline,
//   keyboardType,
//   placeholderTextColor,
//   textAlignVertical,
//   autoCorrect,
//   ...props
// }: any) =>
//   createElement(multiline ? "textarea" : "input", {
//     ...props,
//     type: keyboardType === "email-address" ? "email" : keyboardType === "phone-pad" ? "tel" : "text",
//     onChange: (event: any) => onChangeText?.(event.target.value),
//     style: flattenStyle(style),
//   });
// const TouchableOpacity: any = ({ style, onPress, ...props }: any) =>
//   createElement("button", {
//     ...props,
//     type: "button",
//     onClick: onPress,
//     style: { border: 0, cursor: "pointer", ...flattenStyle(style) },
//   });
// const SafeAreaView = View;
// const KeyboardAvoidingView = View;
// const ScrollView: any = ({ style, contentContainerStyle, children, ...props }: any) =>
//   createElement(
//     "div",
//     { style: { overflowY: "auto", ...flattenStyle(style) }, ...props },
//     createElement("div", { style: flattenStyle(contentContainerStyle) }, children)
//   );
// const Alert = {
//   alert(
//     title: string,
//     message?: string,
//     buttons?: Array<{
//       text?: string;
//       onPress?: () => void;
//       style?: "default" | "cancel" | "destructive";
//     }>
//   ) {
//     const confirmed = buttons?.length
//       ? window.confirm(`${title}\n\n${message || ""}`)
//       : (window.alert(`${title}${message ? `\n\n${message}` : ""}`), true);
//     if (confirmed) (buttons?.[buttons.length - 1]?.onPress || buttons?.[0]?.onPress)?.();
//   },
// };

// const memoryStorage = new Map<string, string>();
// const AsyncStorage = {
//   async getItem(key: string): Promise<string | null> {
//     const storage = (globalThis as any).localStorage;
//     return storage ? storage.getItem(key) : memoryStorage.get(key) ?? null;
//   },
//   async setItem(key: string, value: string): Promise<void> {
//     const storage = (globalThis as any).localStorage;
//     if (storage) {
//       storage.setItem(key, value);
//     } else {
//       memoryStorage.set(key, value);
//     }
//   },
// };

// type Profile = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   registerId: string;
//   phone: string;
//   gender: string;
//   dob: string;
//   district: string;
//   state: string;
//   zipCode: string;
//   university: string;
//   college: string;
//   address: string;
//   photo: string;
// };

// const emptyProfile: Profile = {
//   firstName: "",
//   lastName: "",
//   email: "",
//   registerId: "",
//   phone: "",
//   gender: "",
//   dob: "",
//   district: "",
//   state: "",
//   zipCode: "",
//   university: "",
//   college: "",
//   address: "",
//   photo: "",
// };

// const STORAGE_KEYS = [
//   "student",
//   "studentData",
//   "loggedInStudent",
//   "currentStudent",
//   "user",
//   "studentDetails",
// ];

// export default function EditProfileScreen() {
//   const router = {
//     back: () => {
//       const history = (globalThis as any).history;
//       if (history && history.length > 1) {
//         history.back();
//       }
//     },
//   };

//   const [profile, setProfile] = useState<Profile>(emptyProfile);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const activeStorageKey = useRef("student");

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   const loadProfile = async () => {
//     try {
//       let savedData: any = null;

//       for (const key of STORAGE_KEYS) {
//         const stored = await AsyncStorage.getItem(key);

//         if (stored) {
//           try {
//             savedData = JSON.parse(stored);
//             activeStorageKey.current = key;
//             break;
//           } catch {
//             continue;
//           }
//         }
//       }

//       const savedProfile = await AsyncStorage.getItem("studentProfile");

//       let additionalData: any = {};

//       if (savedProfile) {
//         try {
//           additionalData = JSON.parse(savedProfile);
//         } catch {
//           additionalData = {};
//         }
//       }

//       const data = {
//         ...(savedData || {}),
//         ...additionalData,
//       };

//       const fullName =
//         data.full_name ||
//         data.fullName ||
//         data.student_name ||
//         data.name ||
//         "";

//       const parts = fullName.split(" ");

//       setProfile({
//         firstName:
//           data.firstName || data.first_name || parts[0] || "",
//         lastName:
//           data.lastName ||
//           data.last_name ||
//           parts.slice(1).join(" ") ||
//           "",
//         email: data.email || data.email_id || data.emailId || "",
//         registerId:
//           data.registerId ||
//           data.register_id ||
//           data.registration_number ||
//           data.roll_number ||
//           "",
//         phone:
//           data.phone ||
//           data.mobile ||
//           data.mobile_number ||
//           data.phone_number ||
//           "",
//         gender: data.gender || "",
//         dob: data.dob || data.date_of_birth || "",
//         district: data.district || "",
//         state: data.state || "",
//         zipCode:
//           data.zipCode || data.zip_code || data.pincode || "",
//         university:
//           data.university || data.university_name || "",
//         college: data.college || data.college_name || "",
//         address: data.address || data.residential_address || "",
//         photo:
//           data.photo ||
//           data.profilePhoto ||
//           data.profile_photo ||
//           "",
//       });
//     } catch {
//       Alert.alert("Error", "Unable to load student details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (key: keyof Profile, value: string) => {
//     setProfile((previous) => ({
//       ...previous,
//       [key]: value,
//     }));
//   };

//   const changeProfilePhoto = async () => {
//     try {
//       const browserDocument = (globalThis as any).document;
//       const BrowserFileReader = (globalThis as any).FileReader;

//       if (Platform.OS !== "web" || !browserDocument || !BrowserFileReader) {
//         Alert.alert("Unavailable", "Photo selection is not available on this device.");
//         return;
//       }

//       const input = browserDocument.createElement("input");
//       input.type = "file";
//       input.accept = "image/*";
//       input.onchange = () => {
//         const file = input.files?.[0];
//         if (!file) return;

//         const reader = new BrowserFileReader();
//         reader.onload = () => {
//           if (typeof reader.result === "string") {
//             handleChange("photo", reader.result);
//           }
//         };
//         reader.onerror = () =>
//           Alert.alert("Error", "Unable to read the selected photo.");
//         reader.readAsDataURL(file);
//       };
//       input.click();
//     } catch {
//       Alert.alert("Error", "Unable to select profile photo.");
//     }
//   };

//   const removePhoto = () => {
//     Alert.alert("Remove Photo", "Do you want to remove your photo?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Remove",
//         style: "destructive",
//         onPress: () => handleChange("photo", ""),
//       },
//     ]);
//   };

//   const saveProfile = async () => {
//     if (!profile.firstName.trim()) {
//       Alert.alert("Required", "Please enter your first name.");
//       return;
//     }

//     if (!profile.email.trim()) {
//       Alert.alert("Required", "Please enter your email address.");
//       return;
//     }

//     try {
//       setSaving(true);

//       const fullName =
//         `${profile.firstName} ${profile.lastName}`.trim();

//       const updatedProfile = {
//         ...profile,
//         full_name: fullName,
//         fullName,
//         name: fullName,
//         email: profile.email,
//         register_id: profile.registerId,
//         phone: profile.phone,
//         gender: profile.gender,
//         dob: profile.dob,
//         district: profile.district,
//         state: profile.state,
//         zipCode: profile.zipCode,
//         university: profile.university,
//         college: profile.college,
//         address: profile.address,
//         photo: profile.photo,
//       };

//       await AsyncStorage.setItem(
//         "studentProfile",
//         JSON.stringify(updatedProfile)
//       );

//       const existing = await AsyncStorage.getItem(
//         activeStorageKey.current
//       );

//       if (existing && activeStorageKey.current !== "studentProfile") {
//         try {
//           const oldData = JSON.parse(existing);

//           await AsyncStorage.setItem(
//             activeStorageKey.current,
//             JSON.stringify({
//               ...oldData,
//               ...updatedProfile,
//             })
//           );
//         } catch {
//           // The separately saved studentProfile remains available.
//         }
//       }

//       Alert.alert(
//         "Success",
//         "Student profile updated successfully!",
//         [
//           {
//             text: "OK",
//             onPress: () => router.back(),
//           },
//         ]
//       );
//     } catch {
//       Alert.alert("Error", "Unable to save profile details.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const cancelEdit = () => {
//     router.back();
//   };

//   const Field = ({
//     label,
//     field,
//     placeholder,
//     keyboardType = "default",
//     multiline = false,
//   }: {
//     label: string;
//     field: keyof Profile;
//     placeholder: string;
//     keyboardType?: "default" | "email-address" | "phone-pad" | "numeric";
//     multiline?: boolean;
//   }) => (
//     <View style={styles.formGroup}>
//       <Text style={styles.label}>{label}</Text>
//       <TextInput
//         style={[
//           styles.input,
//           multiline && styles.textArea,
//         ]}
//         value={profile[field]}
//         onChangeText={(value: string) => handleChange(field, value)}
//         placeholder={placeholder}
//         placeholderTextColor="#999"
//         keyboardType={keyboardType}
//         multiline={multiline}
//         textAlignVertical={multiline ? "top" : "center"}
//         autoCorrect={false}
//       />
//     </View>
//   );

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.loadingContainer}>
//         <Text style={styles.loadingText}>Loading profile...</Text>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
//       >
//         <View style={styles.header}>
//           <TouchableOpacity
//             onPress={cancelEdit}
//             style={styles.backButton}
//           >
//             <Text style={styles.backText}>←</Text>
//           </TouchableOpacity>

//           <View style={styles.headerTitle}>
//             <Text style={styles.headerHeading}>Edit Profile</Text>
//             <Text style={styles.headerSubtitle}>
//               Update your personal details
//             </Text>
//           </View>
//         </View>

//         <ScrollView
//           style={styles.scroll}
//           contentContainerStyle={styles.container}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.profileCard}>
//             <Text style={styles.eyebrow}>STUDENT ACCOUNT</Text>
//             <Text style={styles.title}>Personal Information</Text>
//             <Text style={styles.description}>
//               Update your personal and education details.
//             </Text>

//             <View style={styles.photoSection}>
//               <TouchableOpacity
//                 onPress={changeProfilePhoto}
//                 style={styles.avatarWrapper}
//               >
//                 {profile.photo ? (
//                   <Image
//                     source={{ uri: profile.photo }}
//                     style={styles.avatar}
//                   />
//                 ) : (
//                   <View style={styles.avatarPlaceholder}>
//                     <Text style={styles.avatarLetter}>
//                       {profile.firstName
//                         ? profile.firstName.charAt(0).toUpperCase()
//                         : "S"}
//                     </Text>
//                   </View>
//                 )}

//                 <View style={styles.cameraBadge}>
//                   <Text style={styles.cameraText}>📷</Text>
//                 </View>
//               </TouchableOpacity>

//               <View style={styles.photoInfo}>
//                 <Text style={styles.studentName}>
//                   {`${profile.firstName} ${profile.lastName}`.trim() ||
//                     "Student Profile"}
//                 </Text>
//                 <Text style={styles.studentEmail}>
//                   {profile.email || "student@example.com"}
//                 </Text>
//                 <Text style={styles.registerText}>
//                   Register ID: {profile.registerId || "Not added"}
//                 </Text>

//                 <TouchableOpacity onPress={changeProfilePhoto}>
//                   <Text style={styles.changePhoto}>
//                     Change Profile Photo
//                   </Text>
//                 </TouchableOpacity>

//                 {profile.photo !== "" && (
//                   <TouchableOpacity onPress={removePhoto}>
//                     <Text style={styles.removePhoto}>
//                       Remove Photo
//                     </Text>
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </View>

//             <Text style={styles.sectionTitle}>
//               Personal Information
//             </Text>

//             <View style={styles.formGrid}>
//               <Field
//                 label="First Name"
//                 field="firstName"
//                 placeholder="Enter first name"
//               />

//               <Field
//                 label="Last Name"
//                 field="lastName"
//                 placeholder="Enter last name"
//               />

//               <Field
//                 label="Email Address"
//                 field="email"
//                 placeholder="Enter email address"
//                 keyboardType="email-address"
//               />

//               <Field
//                 label="Register ID"
//                 field="registerId"
//                 placeholder="Enter register ID"
//               />

//               <Field
//                 label="Mobile Number"
//                 field="phone"
//                 placeholder="Enter mobile number"
//                 keyboardType="phone-pad"
//               />

//               <Field
//                 label="Gender"
//                 field="gender"
//                 placeholder="Enter Male / Female / Other"
//               />

//               <Field
//                 label="Date of Birth"
//                 field="dob"
//                 placeholder="YYYY-MM-DD"
//               />

//               <Field
//                 label="District"
//                 field="district"
//                 placeholder="Enter district"
//               />

//               <Field
//                 label="State"
//                 field="state"
//                 placeholder="Enter state"
//               />

//               <Field
//                 label="ZIP / PIN Code"
//                 field="zipCode"
//                 placeholder="Enter PIN code"
//                 keyboardType="numeric"
//               />

//               <Field
//                 label="University Name"
//                 field="university"
//                 placeholder="Enter university name"
//               />

//               <Field
//                 label="College Name"
//                 field="college"
//                 placeholder="Enter college name"
//               />

//               <View style={styles.fullWidth}>
//                 <Field
//                   label="Residential Address"
//                   field="address"
//                   placeholder="Enter residential address"
//                   multiline
//                 />
//               </View>
//             </View>

//             <View style={styles.buttonRow}>
//               <TouchableOpacity
//                 style={styles.cancelButton}
//                 onPress={cancelEdit}
//                 disabled={saving}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={[
//                   styles.saveButton,
//                   saving && styles.disabledButton,
//                 ]}
//                 onPress={saveProfile}
//                 disabled={saving}
//               >
//                 <Text style={styles.saveButtonText}>
//                   {saving ? "Saving..." : "Save Changes"}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <Text style={styles.footer}>
//             © 2026 AchievOs · Practice. Perform. Achieve.
//           </Text>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#F5F6FB",
//   },
//   loadingContainer: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#F5F6FB",
//   },
//   loadingText: {
//     color: "#7055DC",
//     fontSize: 15,
//     fontWeight: "600",
//   },
//   header: {
//     height: 72,
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 18,
//     backgroundColor: "#FFFFFF",
//     borderBottomWidth: 1,
//     borderBottomColor: "#EEEEF4",
//   },
//   backButton: {
//     width: 42,
//     height: 42,
//     backgroundColor: "#F0EDFF",
//     borderRadius: 10,
//     alignItems: "center",
//     justifyContent: "center",
//     marginRight: 12,
//   },
//   backText: {
//     fontSize: 25,
//     color: "#7055DC",
//   },
//   headerTitle: {
//     flex: 1,
//   },
//   headerHeading: {
//     fontSize: 18,
//     fontWeight: "800",
//     color: "#24243A",
//   },
//   headerSubtitle: {
//     fontSize: 11,
//     color: "#9292A3",
//     marginTop: 4,
//   },
//   scroll: {
//     flex: 1,
//   },
//   container: {
//     padding: 15,
//     paddingBottom: 35,
//   },
//   profileCard: {
//     backgroundColor: "#FFFFFF",
//     padding: 22,
//     borderRadius: 15,
//     elevation: 2,
//   },
//   eyebrow: {
//     fontSize: 10,
//     fontWeight: "800",
//     letterSpacing: 1.5,
//     color: "#7055DC",
//   },
//   title: {
//     fontSize: 23,
//     fontWeight: "800",
//     color: "#24243A",
//     marginTop: 10,
//   },
//   description: {
//     fontSize: 12,
//     color: "#9292A3",
//     marginTop: 7,
//   },
//   photoSection: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F8F7FF",
//     padding: 15,
//     borderRadius: 12,
//     marginTop: 23,
//     marginBottom: 28,
//   },
//   avatarWrapper: {
//     width: 88,
//     height: 88,
//     position: "relative",
//     marginRight: 17,
//   },
//   avatar: {
//     width: 88,
//     height: 88,
//     borderRadius: 44,
//     borderWidth: 3,
//     borderColor: "#FFFFFF",
//   },
//   avatarPlaceholder: {
//     width: 88,
//     height: 88,
//     borderRadius: 44,
//     backgroundColor: "#E5DDFF",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 3,
//     borderColor: "#FFFFFF",
//   },
//   avatarLetter: {
//     fontSize: 34,
//     fontWeight: "800",
//     color: "#7055DC",
//   },
//   cameraBadge: {
//     position: "absolute",
//     bottom: 0,
//     right: 0,
//     width: 29,
//     height: 29,
//     borderRadius: 15,
//     backgroundColor: "#7055DC",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 2,
//     borderColor: "#FFFFFF",
//   },
//   cameraText: {
//     fontSize: 12,
//   },
//   photoInfo: {
//     flex: 1,
//   },
//   studentName: {
//     fontSize: 16,
//     fontWeight: "800",
//     color: "#29293D",
//   },
//   studentEmail: {
//     fontSize: 11,
//     color: "#88889A",
//     marginTop: 5,
//   },
//   registerText: {
//     fontSize: 11,
//     color: "#88889A",
//     marginTop: 5,
//   },
//   changePhoto: {
//     color: "#7055DC",
//     fontWeight: "700",
//     fontSize: 11,
//     marginTop: 9,
//   },
//   removePhoto: {
//     color: "#D94343",
//     fontWeight: "700",
//     fontSize: 11,
//     marginTop: 7,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "800",
//     color: "#29293D",
//     marginBottom: 17,
//   },
//   formGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   formGroup: {
//     width: "48%",
//     marginBottom: 17,
//   },
//   label: {
//     fontSize: 11,
//     fontWeight: "700",
//     color: "#55556C",
//     marginBottom: 8,
//   },
//   input: {
//     width: "100%",
//     minHeight: 45,
//     borderWidth: 1,
//     borderColor: "#E2E2EB",
//     borderRadius: 8,
//     paddingHorizontal: 11,
//     paddingVertical: 10,
//     backgroundColor: "#FFFFFF",
//     color: "#29293D",
//     fontSize: 13,
//   },
//   textArea: {
//     height: 90,
//     paddingTop: 12,
//   },
//   fullWidth: {
//     width: "100%",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "flex-end",
//     marginTop: 15,
//     paddingTop: 20,
//     borderTopWidth: 1,
//     borderTopColor: "#EEEEF4",
//     gap: 12,
//   },
//   cancelButton: {
//     paddingVertical: 13,
//     paddingHorizontal: 20,
//     backgroundColor: "#F0EDFF",
//     borderRadius: 8,
//   },
//   cancelButtonText: {
//     color: "#7055DC",
//     fontWeight: "800",
//     fontSize: 12,
//   },
//   saveButton: {
//     paddingVertical: 13,
//     paddingHorizontal: 23,
//     backgroundColor: "#7055DC",
//     borderRadius: 8,
//   },
//   saveButtonText: {
//     color: "#FFFFFF",
//     fontWeight: "800",
//     fontSize: 12,
//   },
//   disabledButton: {
//     opacity: 0.6,
//   },
//   footer: {
//     textAlign: "center",
//     fontSize: 10,
//     color: "#9999A9",
//     marginTop: 25,
//   },
// });


import { createElement, useEffect, useRef, useState } from "react";

const Platform = { OS: "web" };
const StyleSheet = { create: <T extends Record<string, any>>(styles: T): T => styles };
const flattenStyle = (style: any): any =>
  Array.isArray(style)
    ? style.reduce((result, item) => ({ ...result, ...flattenStyle(item) }), {})
    : style || {};
const View: any = ({ style, ...props }: any) =>
  createElement("div", { ...props, style: flattenStyle(style) });
const Text: any = ({ style, ...props }: any) =>
  createElement("div", { ...props, style: flattenStyle(style) });
const Image: any = ({ source, style, ...props }: any) =>
  createElement("img", { ...props, src: source?.uri, style: flattenStyle(style) });
const TextInput: any = ({
  style, onChangeText, multiline, keyboardType, placeholderTextColor,
  textAlignVertical, autoCorrect, ...props
}: any) =>
  createElement(multiline ? "textarea" : "input", {
    ...props,
    type: keyboardType === "email-address" ? "email" : keyboardType === "phone-pad" ? "tel" : "text",
    onChange: (event: any) => onChangeText?.(event.target.value),
    style: flattenStyle(style),
  });
const TouchableOpacity: any = ({ style, onPress, ...props }: any) =>
  createElement("button", {
    ...props, type: "button", onClick: onPress,
    style: { border: 0, cursor: "pointer", ...flattenStyle(style) },
  });
const SafeAreaView = View;
const KeyboardAvoidingView = View;
const ScrollView: any = ({ style, contentContainerStyle, children, ...props }: any) =>
  createElement("div", { style: { overflowY: "auto", ...flattenStyle(style) }, ...props },
    createElement("div", { style: flattenStyle(contentContainerStyle) }, children));
const Alert = {
  alert(title: string, message?: string, buttons?: Array<{text?: string; onPress?: () => void; style?: "default" | "cancel" | "destructive"}>) {
    const confirmed = buttons?.length
      ? window.confirm(`${title}\n\n${message || ""}`)
      : (window.alert(`${title}${message ? `\n\n${message}` : ""}`), true);
    if (confirmed) (buttons?.[buttons.length - 1]?.onPress || buttons?.[0]?.onPress)?.();
  },
};

const memoryStorage = new Map<string, string>();
const AsyncStorage = {
  async getItem(key: string): Promise<string | null> {
    const storage = (globalThis as any).localStorage;
    return storage ? storage.getItem(key) : memoryStorage.get(key) ?? null;
  },
  async setItem(key: string, value: string): Promise<void> {
    const storage = (globalThis as any).localStorage;
    if (storage) storage.setItem(key, value);
    else memoryStorage.set(key, value);
  },
};

type Profile = {
  firstName: string; lastName: string; email: string; registerId: string;
  phone: string; gender: string; dob: string; district: string; state: string;
  zipCode: string; university: string; college: string; address: string; photo: string;
};

const emptyProfile: Profile = {
  firstName: "", lastName: "", email: "", registerId: "", phone: "",
  gender: "", dob: "", district: "", state: "", zipCode: "",
  university: "", college: "", address: "", photo: "",
};

const STORAGE_KEYS = ["student", "studentData", "loggedInStudent", "currentStudent", "user", "studentDetails"];

export default function EditProfileScreen() {
  const router = {
    back: () => {
      const history = (globalThis as any).history;
      if (history && history.length > 1) history.back();
    },
  };

  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const activeStorageKey = useRef("student");

  useEffect(() => {
    loadProfile();
    const savedTheme = (globalThis as any).localStorage?.getItem("achievoTheme");
    setDarkMode(savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    setDarkMode((previous) => {
      const next = !previous;
      (globalThis as any).localStorage?.setItem("achievoTheme", next ? "dark" : "light");
      return next;
    });
  };

  const loadProfile = async () => {
    try {
      let savedData: any = null;
      for (const key of STORAGE_KEYS) {
        const stored = await AsyncStorage.getItem(key);
        if (!stored) continue;
        try {
          savedData = JSON.parse(stored);
          activeStorageKey.current = key;
          break;
        } catch { continue; }
      }

      const savedProfile = await AsyncStorage.getItem("studentProfile");
      let additionalData: any = {};
      if (savedProfile) {
        try { additionalData = JSON.parse(savedProfile); } catch { additionalData = {}; }
      }
      const data = { ...(savedData || {}), ...additionalData };
      const fullName = data.full_name || data.fullName || data.student_name || data.name || "";
      const parts = fullName.split(" ");

      setProfile({
        firstName: data.firstName || data.first_name || parts[0] || "",
        lastName: data.lastName || data.last_name || parts.slice(1).join(" ") || "",
        email: data.email || data.email_id || data.emailId || "",
        registerId: data.registerId || data.register_id || data.registration_number || data.roll_number || "",
        phone: data.phone || data.mobile || data.mobile_number || data.phone_number || "",
        gender: data.gender || "", dob: data.dob || data.date_of_birth || "",
        district: data.district || "", state: data.state || "",
        zipCode: data.zipCode || data.zip_code || data.pincode || "",
        university: data.university || data.university_name || "",
        college: data.college || data.college_name || "",
        address: data.address || data.residential_address || "",
        photo: data.photo || data.profilePhoto || data.profile_photo || "",
      });
    } catch {
      Alert.alert("Error", "Unable to load student details.");
    } finally { setLoading(false); }
  };

  const handleChange = (key: keyof Profile, value: string) =>
    setProfile((previous) => ({ ...previous, [key]: value }));

  const changeProfilePhoto = async () => {
    try {
      const doc = (globalThis as any).document;
      const Reader = (globalThis as any).FileReader;
      if (Platform.OS !== "web" || !doc || !Reader) {
        Alert.alert("Unavailable", "Photo selection is not available on this device.");
        return;
      }
      const input = doc.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          Alert.alert("Invalid file", "Please select an image.");
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          Alert.alert("Image too large", "Please select an image smaller than 2 MB.");
          return;
        }
        const reader = new Reader();
        reader.onload = () => {
          if (typeof reader.result === "string") handleChange("photo", reader.result);
        };
        reader.onerror = () => Alert.alert("Error", "Unable to read the selected photo.");
        reader.readAsDataURL(file);
      };
      input.click();
    } catch { Alert.alert("Error", "Unable to select profile photo."); }
  };

  const removePhoto = () => Alert.alert("Remove Photo", "Do you want to remove your photo?", [
    { text: "Cancel", style: "cancel" },
    { text: "Remove", style: "destructive", onPress: () => handleChange("photo", "") },
  ]);

  const saveProfile = async () => {
    if (!profile.firstName.trim()) return Alert.alert("Required", "Please enter your first name.");
    if (!profile.email.trim()) return Alert.alert("Required", "Please enter your email address.");
    try {
      setSaving(true);
      const fullName = `${profile.firstName} ${profile.lastName}`.trim();
      const updatedProfile = {
        ...profile, full_name: fullName, fullName, name: fullName,
        email: profile.email, register_id: profile.registerId, phone: profile.phone,
        gender: profile.gender, dob: profile.dob, district: profile.district,
        state: profile.state, zipCode: profile.zipCode, university: profile.university,
        college: profile.college, address: profile.address, photo: profile.photo,
      };
      await AsyncStorage.setItem("studentProfile", JSON.stringify(updatedProfile));
      const existing = await AsyncStorage.getItem(activeStorageKey.current);
      if (existing && activeStorageKey.current !== "studentProfile") {
        try {
          await AsyncStorage.setItem(activeStorageKey.current,
            JSON.stringify({ ...JSON.parse(existing), ...updatedProfile }));
        } catch { /* Keep studentProfile as the saved copy. */ }
      }
      Alert.alert("Success", "Student profile updated successfully!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch { Alert.alert("Error", "Unable to save profile details."); }
    finally { setSaving(false); }
  };

  const cancelEdit = () => router.back();

  const theme = darkMode ? {
    page: "#07142E", header: "#0B1D3D", card: "#102448", soft: "#142B52",
    soft2: "#18345F", border: "#294875", text: "#F3F7FF", muted: "#A9B9D3",
    purple: "#38BDF8", purpleSoft: "#123D68", button: "#087DE8",
    danger: "#FF8585", white: "#FFFFFF",
  } : {
    page: "#F4F0FF", header: "#FFFFFF", card: "#FFFFFF", soft: "#F8F5FF",
    soft2: "#EEE8FF", border: "#E5DCFF", text: "#211746", muted: "#85809B",
    purple: "#7055DC", purpleSoft: "#F0EDFF", button: "#7055DC",
    danger: "#D94343", white: "#FFFFFF",
  };

  const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: theme.page },
    loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: theme.page },
    loadingText: { color: theme.purple, fontSize: 15, fontWeight: "600" },
    header: { minHeight: 72, flexDirection: "row", alignItems: "center", paddingHorizontal: 18, paddingVertical: 10, backgroundColor: theme.header, borderBottomWidth: 1, borderBottomColor: theme.border },
    backButton: { width: 42, height: 42, backgroundColor: theme.purpleSoft, borderRadius: 10, alignItems: "center", justifyContent: "center", marginRight: 12 },
    backText: { fontSize: 25, color: theme.purple },
    headerTitle: { flex: 1 },
    headerHeading: { fontSize: 18, fontWeight: "800", color: theme.text },
    headerSubtitle: { fontSize: 11, color: theme.muted, marginTop: 4 },
    themeButton: { paddingVertical: 9, paddingHorizontal: 12, borderRadius: 9, backgroundColor: theme.purpleSoft },
    themeButtonText: { color: theme.purple, fontSize: 12, fontWeight: "800" },
    scroll: { flex: 1 },
    container: { padding: 15, paddingBottom: 35 },
    profileCard: { backgroundColor: theme.card, padding: 22, borderRadius: 15, elevation: 2, borderWidth: 1, borderColor: theme.border },
    eyebrow: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5, color: theme.purple },
    title: { fontSize: 23, fontWeight: "800", color: theme.text, marginTop: 10 },
    description: { fontSize: 12, color: theme.muted, marginTop: 7 },
    photoSection: { flexDirection: "row", alignItems: "center", backgroundColor: theme.soft, padding: 15, borderRadius: 12, marginTop: 23, marginBottom: 28, borderWidth: 1, borderColor: theme.border },
    avatarWrapper: { width: 88, height: 88, position: "relative", marginRight: 17 },
    avatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: theme.white },
    avatarPlaceholder: { width: 88, height: 88, borderRadius: 44, backgroundColor: theme.soft2, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: theme.white },
    avatarLetter: { fontSize: 34, fontWeight: "800", color: theme.purple },
    cameraBadge: { position: "absolute", bottom: 0, right: 0, width: 29, height: 29, borderRadius: 15, backgroundColor: theme.button, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: theme.white },
    cameraText: { fontSize: 12 },
    photoInfo: { flex: 1 },
    studentName: { fontSize: 16, fontWeight: "800", color: theme.text },
    studentEmail: { fontSize: 11, color: theme.muted, marginTop: 5 },
    registerText: { fontSize: 11, color: theme.muted, marginTop: 5 },
    changePhoto: { color: theme.purple, fontWeight: "700", fontSize: 11, marginTop: 9 },
    removePhoto: { color: theme.danger, fontWeight: "700", fontSize: 11, marginTop: 7 },
    sectionTitle: { fontSize: 16, fontWeight: "800", color: theme.text, marginBottom: 17 },
    formGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
    formGroup: { width: "48%", marginBottom: 17 },
    label: { fontSize: 11, fontWeight: "700", color: theme.muted, marginBottom: 8 },
    input: { width: "100%", minHeight: 45, borderWidth: 1, borderColor: theme.border, borderRadius: 8, paddingHorizontal: 11, paddingVertical: 10, backgroundColor: theme.soft, color: theme.text, fontSize: 13, outlineStyle: "none" },
    textArea: { height: 90, paddingTop: 12 },
    fullWidth: { width: "100%" },
    buttonRow: { flexDirection: "row", justifyContent: "flex-end", marginTop: 15, paddingTop: 20, borderTopWidth: 1, borderTopColor: theme.border, gap: 12 },
    cancelButton: { paddingVertical: 13, paddingHorizontal: 20, backgroundColor: theme.purpleSoft, borderRadius: 8 },
    cancelButtonText: { color: theme.purple, fontWeight: "800", fontSize: 12 },
    saveButton: { paddingVertical: 13, paddingHorizontal: 23, backgroundColor: theme.button, borderRadius: 8 },
    saveButtonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 12 },
    disabledButton: { opacity: 0.6 },
    footer: { textAlign: "center", fontSize: 10, color: theme.muted, marginTop: 25 },
  });

  const Field = ({ label, field, placeholder, keyboardType = "default", multiline = false }: {
    label: string; field: keyof Profile; placeholder: string;
    keyboardType?: "default" | "email-address" | "phone-pad" | "numeric"; multiline?: boolean;
  }) => (
    <View style={styles.formGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, multiline && styles.textArea]}
        value={profile[field]} onChangeText={(value: string) => handleChange(field, value)}
        placeholder={placeholder} placeholderTextColor={theme.muted} keyboardType={keyboardType}
        multiline={multiline} textAlignVertical={multiline ? "top" : "center"} autoCorrect={false} />
    </View>
  );

  if (loading) return (
    <SafeAreaView style={styles.loadingContainer}>
      <Text style={styles.loadingText}>Loading profile...</Text>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height" keyboardVerticalOffset={0}>
        <View style={styles.header}>
          <TouchableOpacity onPress={cancelEdit} style={styles.backButton}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Text style={styles.headerHeading}>Edit Profile</Text>
            <Text style={styles.headerSubtitle}>Update your personal details</Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
            <Text style={styles.themeButtonText}>{darkMode ? "☀ Light" : "☾ Dark"}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.profileCard}>
            <Text style={styles.eyebrow}>STUDENT ACCOUNT</Text>
            <Text style={styles.title}>Personal Information</Text>
            <Text style={styles.description}>Update your personal and education details.</Text>

            <View style={styles.photoSection}>
              <TouchableOpacity onPress={changeProfilePhoto} style={styles.avatarWrapper}>
                {profile.photo ? <Image source={{ uri: profile.photo }} style={styles.avatar} /> :
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarLetter}>{profile.firstName ? profile.firstName.charAt(0).toUpperCase() : "S"}</Text>
                  </View>}
                <View style={styles.cameraBadge}><Text style={styles.cameraText}>📷</Text></View>
              </TouchableOpacity>
              <View style={styles.photoInfo}>
                <Text style={styles.studentName}>{`${profile.firstName} ${profile.lastName}`.trim() || "Student Profile"}</Text>
                <Text style={styles.studentEmail}>{profile.email || "student@example.com"}</Text>
                <Text style={styles.registerText}>Register ID: {profile.registerId || "Not added"}</Text>
                <TouchableOpacity onPress={changeProfilePhoto}><Text style={styles.changePhoto}>Change Profile Photo</Text></TouchableOpacity>
                {profile.photo !== "" && <TouchableOpacity onPress={removePhoto}><Text style={styles.removePhoto}>Remove Photo</Text></TouchableOpacity>}
              </View>
            </View>

            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.formGrid}>
              <Field label="First Name" field="firstName" placeholder="Enter first name" />
              <Field label="Last Name" field="lastName" placeholder="Enter last name" />
              <Field label="Email Address" field="email" placeholder="Enter email address" keyboardType="email-address" />
              <Field label="Register ID" field="registerId" placeholder="Enter register ID" />
              <Field label="Mobile Number" field="phone" placeholder="Enter mobile number" keyboardType="phone-pad" />
              <Field label="Gender" field="gender" placeholder="Enter Male / Female / Other" />
              <Field label="Date of Birth" field="dob" placeholder="YYYY-MM-DD" />
              <Field label="District" field="district" placeholder="Enter district" />
              <Field label="State" field="state" placeholder="Enter state" />
              <Field label="ZIP / PIN Code" field="zipCode" placeholder="Enter PIN code" keyboardType="numeric" />
              <Field label="University Name" field="university" placeholder="Enter university name" />
              <Field label="College Name" field="college" placeholder="Enter college name" />
              <View style={styles.fullWidth}>
                <Field label="Residential Address" field="address" placeholder="Enter residential address" multiline />
              </View>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelEdit} disabled={saving}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.saveButton, saving && styles.disabledButton]} onPress={saveProfile} disabled={saving}>
                <Text style={styles.saveButtonText}>{saving ? "Saving..." : "Save Changes"}</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.footer}>© 2026 AchievOs · Practice. Perform. Achieve.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
