import { HoroscopeDetail } from '../HoroscopeDetail'

export default function HoroscopeDetailExample() {
  return (
    <HoroscopeDetail 
      sign="मेष"
      description="आज तपाईंको दिन धेरै राम्रो हुनेछ। आर्थिक पक्षमा सुधार आउनेछ र नयाँ अवसरहरू प्राप्त हुनेछन्। स्वास्थ्य राम्रो रहनेछ तर आराम पनि आवश्यक छ।"
      imageUrl="https://i.ibb.co/KFpJXPN/ic-sodiac-1.png"
      onBack={() => console.log('Back clicked')}
    />
  )
}
