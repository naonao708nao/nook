-- ============================================
-- Debug function to check auth.uid()
-- ============================================

CREATE OR REPLACE FUNCTION public.debug_auth_uid()
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN json_build_object(
    'auth_uid', auth.uid(),
    'current_user', current_user,
    'session_user', session_user
  );
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION public.debug_auth_uid() TO authenticated;
