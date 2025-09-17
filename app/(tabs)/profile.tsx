import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  Switch,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Settings, 
  LogOut,
  ChevronRight,
  Bell,
  Moon,
  Globe,
  LogIn
} from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { GradientButton } from '@/components/GradientButton';
import { InputField } from '@/components/InputField';
import { useAuthStore } from '@/store/authStore';
import { useAstrologyStore } from '@/store/astrologyStore';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, isAuthenticated, guestMode, signOut, updateUser, updateBirthDetails, disableGuestMode } = useAuthStore();
  const { generateBirthChart } = useAstrologyStore();
  
  const [birthDate, setBirthDate] = useState(user?.birthDetails?.date || '');
  const [birthTime, setBirthTime] = useState(user?.birthDetails?.time || '');
  const [birthLocation, setBirthLocation] = useState(user?.birthDetails?.location || '');
  
  const [notifications, setNotifications] = useState(user?.preferences?.notifications || false);
  const [darkMode, setDarkMode] = useState(user?.preferences?.darkMode || false);
  
  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Sign Out",
          onPress: () => {
            signOut();
            router.replace('/(tabs)');
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleExitGuestMode = () => {
    disableGuestMode();
    router.replace('/(auth)');
  };

  const handleSaveBirthDetails = () => {
    if (!isAuthenticated && !guestMode) {
      Alert.alert(
        "Authentication Required", 
        "Please sign in or create an account to save your birth details and generate a personal birth chart.",
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          {
            text: "Sign In",
            onPress: () => {
              disableGuestMode();
              router.replace('/(auth)/login');
            }
          }
        ]
      );
      return;
    }

    if (!birthDate || !birthTime || !birthLocation) {
      Alert.alert("Missing Information", "Please fill in all birth details");
      return;
    }
    
    // For guest mode, we can still show a preview but prompt to sign in to save
    if (guestMode) {
      Alert.alert(
        "Guest Mode", 
        "You're currently in guest mode. Your birth details will be used to generate a preview, but won't be saved. Sign in to save your personal birth chart.",
        [
          {
            text: "Continue as Guest",
            onPress: () => {
              // Generate temporary birth chart without saving
              generateBirthChart(birthDate, birthTime, birthLocation);
              router.push('/birthchart');
            }
          },
          {
            text: "Sign In",
            onPress: () => {
              disableGuestMode();
              router.replace('/(auth)/login');
            }
          }
        ]
      );
      return;
    }
    
    // Update user birth details if authenticated
    if (isAuthenticated) {
      updateBirthDetails({
        date: birthDate,
        time: birthTime,
        location: birthLocation
      });
    }
    
    // Generate birth chart with the provided details
    generateBirthChart(birthDate, birthTime, birthLocation);
    
    Alert.alert("Success", "Your birth details have been saved", [
      {
        text: "View Birth Chart",
        onPress: () => router.push('/birthchart')
      },
      {
        text: "OK",
        style: "cancel"
      }
    ]);
  };

  const toggleNotifications = (value: boolean) => {
    if (!isAuthenticated) {
      Alert.alert("Authentication Required", "Please sign in to change notification settings");
      return;
    }
    
    setNotifications(value);
    updateUser({
      preferences: {
        notifications: value,
        darkMode: user?.preferences?.darkMode || false,
        language: user?.preferences?.language || "en"
      }
    });
  };

  const toggleDarkMode = (value: boolean) => {
    if (!isAuthenticated) {
      Alert.alert("Authentication Required", "Please sign in to change theme settings");
      return;
    }
    
    setDarkMode(value);
    updateUser({
      preferences: {
        notifications: user?.preferences?.notifications || false,
        darkMode: value,
        language: user?.preferences?.language || "en"
      }
    });
  };

  // If not authenticated and not in guest mode, show sign in screen
  if (!isAuthenticated && !guestMode) {
    return (
      <ScrollView 
        style={styles.container}
        contentContainerStyle={[styles.contentContainer, styles.authContainer]}
      >
        <View style={styles.authContent}>
          <View style={styles.logoContainer}>
            <View style={styles.logoBackground}>
              <Text style={styles.logoSymbol}>✨</Text>
            </View>
          </View>
          
          <Text style={styles.authTitle}>Sign In to Access Your Profile</Text>
          <Text style={styles.authSubtitle}>
            Create a personal account to save your birth chart, readings, and preferences
          </Text>
          
          <GradientButton
            title="Sign In"
            onPress={() => router.push('/(auth)/login')}
            style={styles.authButton}
            fullWidth
          />
          
          <GradientButton
            title="Create Account"
            onPress={() => router.push('/(auth)/signup')}
            gradientColors={['#FFFFFF', '#F8F9FE']}
            textStyle={{ color: colors.primary }}
            style={styles.authSecondaryButton}
            fullWidth
          />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={['#F2E6FF', '#E6ECFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.profileHeader}
      >
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0) || (guestMode ? 'G' : 'U')}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.name || (guestMode ? 'Guest User' : 'User')}</Text>
        {user?.email && <Text style={styles.userEmail}>{user.email}</Text>}
        
        {guestMode && (
          <View style={styles.guestBadge}>
            <Text style={styles.guestText}>Guest Mode</Text>
          </View>
        )}
        
        {user?.sunSign && (
          <View style={styles.zodiacBadge}>
            <Text style={styles.zodiacText}>{user.sunSign}</Text>
          </View>
        )}
      </LinearGradient>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Birth Details</Text>
        <Text style={styles.sectionSubtitle}>
          Enter your birth information to generate your birth chart
        </Text>
        
        <InputField
          label="Birth Date"
          placeholder="MM/DD/YYYY"
          value={birthDate}
          onChangeText={setBirthDate}
          icon={<Calendar size={20} color={colors.textSecondary} />}
        />
        
        <InputField
          label="Birth Time"
          placeholder="HH:MM AM/PM"
          value={birthTime}
          onChangeText={setBirthTime}
          icon={<Clock size={20} color={colors.textSecondary} />}
        />
        
        <InputField
          label="Birth Location"
          placeholder="City, Country"
          value={birthLocation}
          onChangeText={setBirthLocation}
          icon={<MapPin size={20} color={colors.textSecondary} />}
        />
        
        <GradientButton
          title="Generate Birth Chart"
          onPress={handleSaveBirthDetails}
          style={styles.saveButton}
          fullWidth
        />

        {guestMode && (
          <Text style={styles.guestNote}>
            Note: In guest mode, your birth chart will be generated but not saved. Sign in to save your personal birth chart.
          </Text>
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: '#D9D9D9', true: colors.primaryLight }}
            thumbColor={notifications ? colors.primary : '#F4F3F4'}
            ios_backgroundColor="#D9D9D9"
            disabled={!isAuthenticated}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Moon size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#D9D9D9', true: colors.primaryLight }}
            thumbColor={darkMode ? colors.primary : '#F4F3F4'}
            ios_backgroundColor="#D9D9D9"
            disabled={!isAuthenticated}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Globe size={20} color={colors.primary} />
          </View>
          <Text style={styles.settingText}>Language</Text>
          <TouchableOpacity style={styles.settingAction} disabled={!isAuthenticated}>
            <Text style={styles.settingActionText}>English</Text>
            <ChevronRight size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>
      
      {isAuthenticated ? (
        <TouchableOpacity 
          style={styles.signOutButton}
          onPress={handleSignOut}
        >
          <LogOut size={20} color={colors.error} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      ) : guestMode ? (
        <TouchableOpacity 
          style={styles.signInButton}
          onPress={handleExitGuestMode}
        >
          <LogIn size={20} color={colors.primary} />
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  authContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  authContent: {
    alignItems: 'center',
    padding: 24,
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  authSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  authButton: {
    marginBottom: 16,
  },
  authSecondaryButton: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBackground: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoSymbol: {
    fontSize: 40,
  },
  profileHeader: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  zodiacBadge: {
    backgroundColor: 'rgba(138, 86, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  zodiacText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  guestBadge: {
    backgroundColor: 'rgba(255, 159, 86, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
  },
  guestText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 16,
  },
  guestNote: {
    fontSize: 14,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 12,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(138, 86, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  settingAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingActionText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginRight: 4,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.error,
    marginLeft: 8,
  },
  signInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  signInText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
});