import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const SUPABASE_URL = 'https://yuetxfmguolghnldjbrt.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl1ZXR4Zm1ndW9sZ2hubGRqYnJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2MjI1MTIsImV4cCI6MjA5NTE5ODUxMn0.7l_Bhdsv8b9CdFU1RORBhZEEDJWkBvUoP9Pbv6-yUmY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
