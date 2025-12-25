import { View, Text, Alert, TouchableOpacity } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Ionicons } from '@expo/vector-icons';


const DangerZone = () => {
    const { colors } = useTheme();

    const settingsStyles = createSettingsStyles(colors);

    const clearAllTodos = useMutation(api.todos.clearAllTodos);

    const handleResetApp = async () => {
      Alert.alert("Reset App","Are you sure you want to reset the app? This will delete all your todos and cannot be undone.",[
        {text:"Cancel",style:"cancel"},
        {
            text:"Deleted All", style:"destructive", onPress: async ()=>{
                try{
                    const result = await clearAllTodos();
                    Alert.alert("App reset successfully", `Successfully deleted ${result.deletedCount} todos. `);
                }catch(error){
                    console.error("Error clearing todos:", error);
                    Alert.alert("Error","There was an error resetting the app. Please try again.");
                }
            }
        }
      ])
    }

  return (
    <View>
      <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
          <Text style={settingsStyles.sectionTitleDanger}>Danger Zone</Text>
          
          <TouchableOpacity style={[settingsStyles.actionButton, {borderBottomWidth:0}]} onPress={handleResetApp} activeOpacity={0.7}>
            <View style={settingsStyles.actionLeft}>
                <LinearGradient colors={colors.gradients.danger} style={settingsStyles.settingIcon}>
                    <Ionicons name='trash' size={18} color={"#fff"}/>
                </LinearGradient>
                <Text style={settingsStyles.actionText}>Reset App</Text>
            </View>
            <Ionicons name='chevron-forward' size={18} color={colors.textMuted}/>
          </TouchableOpacity>
      </LinearGradient>
    </View>
  )
}

export default DangerZone