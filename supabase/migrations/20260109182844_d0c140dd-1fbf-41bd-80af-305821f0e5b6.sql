-- Create table to store bus/driver locations
CREATE TABLE public.bus_locations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  driver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  heading DOUBLE PRECISION DEFAULT 0,
  speed DOUBLE PRECISION DEFAULT 0,
  bus_number TEXT,
  route_name TEXT,
  is_active BOOLEAN DEFAULT true,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table to link students/parents to buses they should track
CREATE TABLE public.bus_assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  bus_location_id UUID NOT NULL REFERENCES public.bus_locations(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, bus_location_id)
);

-- Enable RLS
ALTER TABLE public.bus_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bus_assignments ENABLE ROW LEVEL SECURITY;

-- Drivers can manage their own location
CREATE POLICY "Drivers can insert their location"
ON public.bus_locations FOR INSERT
WITH CHECK (auth.uid() = driver_id);

CREATE POLICY "Drivers can update their location"
ON public.bus_locations FOR UPDATE
USING (auth.uid() = driver_id);

-- Everyone can view active bus locations (for tracking)
CREATE POLICY "Anyone can view active bus locations"
ON public.bus_locations FOR SELECT
USING (is_active = true);

-- Users can view their own assignments
CREATE POLICY "Users can view their assignments"
ON public.bus_assignments FOR SELECT
USING (auth.uid() = user_id);

-- Admins/system can manage assignments (for now, allow authenticated users)
CREATE POLICY "Authenticated users can manage assignments"
ON public.bus_assignments FOR ALL
USING (auth.uid() IS NOT NULL);

-- Enable realtime for bus_locations
ALTER PUBLICATION supabase_realtime ADD TABLE public.bus_locations;

-- Create index for faster queries
CREATE INDEX idx_bus_locations_driver ON public.bus_locations(driver_id);
CREATE INDEX idx_bus_locations_active ON public.bus_locations(is_active);
CREATE INDEX idx_bus_assignments_user ON public.bus_assignments(user_id);