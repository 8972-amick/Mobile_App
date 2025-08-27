 import {View, Text, TouchableOpacity} from 'react-native'
 import Icon from "react-native-vector-icons/FontAwesome";
 import {useRouter} from "expo-router";
 import styles from '../../homepage.js';



const homepage = () => {
  const router = useRouter();
  return (
    <View style={[styles.container, { backgroundColor: '#e0e7ff' }]}> 
      <View style={{ width: '100%', height: 120, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
        <Icon name='align-left' size={40} color='#2563eb' style={{ marginRight: 10 }} />
        <Text style={[styles.title, { fontSize: 36, color: '#2563eb', letterSpacing: 2 }]}>GAIN KNOWLEDGE</Text>
      </View>

      <View style={{ width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-evenly', alignItems: 'center', backgroundColor: '#fff', borderRadius: 40, padding: 24, shadowColor: '#2563eb', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 }}>
          <TouchableOpacity onPress={() => router.push('/home/dashboard')}>
            <View style={[styles.card, { margin: 12, width: 160, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#a78bfa' }]}> 
              <View style={{ width: 70, height: 70, backgroundColor: '#a78bfa', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, shadowColor: '#a78bfa', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}>
                <Icon name="home" size={36} color="#fff" />
              </View>
              <Text style={[styles.subtitle, { fontWeight: 'bold', color: '#7c3aed' }]}>Dashboard</Text>
            </View>
          </TouchableOpacity>

        <View style={[styles.card, { margin: 12, width: 160, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#a78bfa' }]}> 
          <View style={{ width: 70, height: 70, backgroundColor: '#a78bfa', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, shadowColor: '#a78bfa', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}>
            <Icon name="users" size={36} color="#fff" />
          </View>
          <Text style={[styles.subtitle, { fontWeight: 'bold', color: '#7c3aed' }]}>Borrower</Text>
        </View>

        <View style={[styles.card, { margin: 12, width: 160, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#22c55e' }]}> 
          <View style={{ width: 70, height: 70, backgroundColor: '#22c55e', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, shadowColor: '#22c55e', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}>
            <Icon name="book" size={36} color="#fff" />
          </View>
          <Text style={[styles.subtitle, { fontWeight: 'bold', color: '#22c55e' }]}>Books</Text>
        </View>

        <View style={[styles.card, { margin: 12, width: 160, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#fde047' }]}> 
          <View style={{ width: 70, height: 70, backgroundColor: '#fde047', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, shadowColor: '#fde047', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}>
            <Icon name="info" size={36} color="#fff" />
          </View>
          <Text style={[styles.subtitle, { fontWeight: 'bold', color: '#fde047' }]}>About Us</Text>
        </View>
        <View style={[styles.card, { margin: 12, width: 160, height: 160, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#fde047' }]}> 
          <View style={{ width: 70, height: 70, backgroundColor: '#fde047', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 10, shadowColor: '#fde047', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 }}>
            <Icon name="phone" size={36} color="#fff" />
          </View>
          <Text style={[styles.subtitle, { fontWeight: 'bold', color: '#fde047' }]}>Contact Us</Text>
        </View>
      </View>
    </View>
  );
}

export default homepage