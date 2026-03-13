-- Tabla de suscriptores para el newsletter de River Plate
CREATE TABLE IF NOT EXISTS public.subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  subscribed BOOLEAN DEFAULT true
);

-- Habilitar RLS
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserciones públicas (cualquiera puede suscribirse)
CREATE POLICY "Anyone can subscribe" ON public.subscribers
  FOR INSERT
  WITH CHECK (true);

-- Política para permitir lectura solo a usuarios autenticados (admin)
CREATE POLICY "Only authenticated users can view subscribers" ON public.subscribers
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Índice para búsquedas por email
CREATE INDEX IF NOT EXISTS subscribers_email_idx ON public.subscribers(email);
