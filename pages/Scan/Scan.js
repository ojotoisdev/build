import React from 'react';
import { View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import AppButton from '../../component/Buttons/AppButton';

export default function Scan() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      <AppButton
        title="Scan"
        onPress={() => console.log('Scan pressed')}
        icon={<Ionicons name="scan" size={24} color="#fff" />}
        style={{ width: 120, height: 120, backgroundColor: '' }}
      />

      
    </View>
  );
}
