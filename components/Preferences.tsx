import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const Preferences = () => {
    const [isAutoSync, setIsAutoSync] = useState<boolean>(true);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState<boolean>(false);

    const {isDarkMode, toggleDarkMode, colors} = useTheme();

    const settingsStyles = createSettingsStyles (colors);
    
  return (
    <View>
        <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Preferences</Text>
{/* DARK MODE */}
            <View style={settingsStyles.settingItem}>
                <View style={settingsStyles.settingLeft}>
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
                        <Ionicons name='moon' size={18} color={"#fff"} />
                    </LinearGradient>
                    <Text style={settingsStyles.settingText}>Dark Mode</Text>
                </View>
                <Switch value={isDarkMode} onValueChange={toggleDarkMode} thumbColor={"#fff"}/>
            </View>
{/* NOTIFICATIONS */}
            <View style={settingsStyles.settingItem}>
                <View style={settingsStyles.settingLeft}>
                    <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
                        <Ionicons name='notifications' size={18} color={"#fff"} />
                    </LinearGradient>
                    <Text style={settingsStyles.settingText}>Notifications</Text>
                </View>
                <Switch value={isNotificationsEnabled} onValueChange={()=> setIsNotificationsEnabled(!isNotificationsEnabled)} thumbColor={"#fff"}/>
            </View>


            {/* AUTO SYNC */}
            <View style={settingsStyles.settingItem}>
                <View style={settingsStyles.settingLeft}>
                    <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}>
                        <Ionicons name='notifications' size={18} color={"#fff"} />
                    </LinearGradient>
                    <Text style={settingsStyles.settingText}>Auto Sync</Text>
                </View>
                <Switch value={isAutoSync} onValueChange={()=> setIsAutoSync(!isAutoSync)} thumbColor={"#fff"}/>
            </View>
        </LinearGradient>
    </View>
  )
}

export default Preferences