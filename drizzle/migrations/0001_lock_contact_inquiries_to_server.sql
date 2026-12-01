CREATE POLICY "Block visitor access to contact inquiries"
  ON public.contact_inquiries
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);