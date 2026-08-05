import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PostProvider } from '../context/PostContext';
import UploadPhotosScreen from '../screens/post/UploadPhotosScreen';
import SelectCategoryScreen from '../screens/post/SelectCategoryScreen';
import AddDetailsScreen from '../screens/post/AddDetailsScreen';
import PreviewPublishScreen from '../screens/post/PreviewPublishScreen';

const Stack = createNativeStackNavigator();

function PostStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="UploadPhotos"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="UploadPhotos" component={UploadPhotosScreen} />
      <Stack.Screen name="SelectCategory" component={SelectCategoryScreen} />
      <Stack.Screen name="AddDetails" component={AddDetailsScreen} />
      <Stack.Screen name="PreviewPublish" component={PreviewPublishScreen} />
    </Stack.Navigator>
  );
}

export default function PostStack() {
  return (
    <PostProvider>
      <PostStackNavigator />
    </PostProvider>
  );
}
