CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can read their own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  sku text NOT NULL DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  category text NOT NULL DEFAULT 'Essentials',
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  details text[] NOT NULL DEFAULT '{}',
  care text[] NOT NULL DEFAULT '{}',
  colors jsonb NOT NULL DEFAULT '[]'::jsonb,
  sizes text[] NOT NULL DEFAULT '{}',
  inventory integer NOT NULL DEFAULT 0,
  new_arrival boolean NOT NULL DEFAULT false,
  featured boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
  ON public.products FOR SELECT TO anon, authenticated
  USING (active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert products"
  ON public.products FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update products"
  ON public.products FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete products"
  ON public.products FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.journal_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  tag text NOT NULL DEFAULT 'Notes',
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  image text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  published_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.journal_posts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.journal_posts TO authenticated;
GRANT ALL ON public.journal_posts TO service_role;
ALTER TABLE public.journal_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published posts"
  ON public.journal_posts FOR SELECT TO anon, authenticated
  USING (published OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert posts"
  ON public.journal_posts FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update posts"
  ON public.journal_posts FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete posts"
  ON public.journal_posts FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER journal_posts_updated_at BEFORE UPDATE ON public.journal_posts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "Admins can upload product images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update product images"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete product images"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can list product images"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));

INSERT INTO public.products (slug, name, sku, price, category, tagline, description, details, care, colors, sizes, inventory, new_arrival, featured, sort_order) VALUES
('ile-top', 'Ilè Top', 'LVS-ILE-TOP', 250, 'Tops', 'An everyday essential with a refined silhouette.', 'The Ilè Top is cut from a mid-weight woven cotton with a soft, dry hand. A grandad collar, half placket and dropped shoulder give it an unhurried, generous line that sits easily over trousers or denim.',
 ARRAY['Relaxed fit with dropped shoulder','Grandad collar, four-button placket','100% woven cotton, 160gsm','Curved hem, side vents','Model is 6''1" wearing size M'],
 ARRAY['Machine wash cold on a gentle cycle','Wash with like colours','Do not bleach or tumble dry','Warm iron on reverse'],
 '[{"name":"Cream","hex":"#EFE9DE","image":"/__l5e/assets-v1/3589ac9e-25ab-428b-8eb0-f84e28caa45e/ile-top-cream.jpg"},{"name":"Black","hex":"#12100E","image":"/__l5e/assets-v1/97502900-62c9-4874-ac8e-ce9cf5f2f7a0/ile-top-black.jpg"},{"name":"Burnt Orange","hex":"#C65A24","image":"/__l5e/assets-v1/49ad4b31-0c21-493a-9796-98bf44e586b1/ile-top-orange.jpg"}]'::jsonb,
 ARRAY['S','M','L','XL','XXL'], 42, true, true, 1),
('ile-shirt', 'Ilè Shirt', 'LVS-ILE-SHT', 250, 'Tops', 'A short-sleeve shirt with quiet structure.', 'A boxy short-sleeve shirt in a deep earth brown. Full button placket, camp-adjacent collar and a curved hem designed to be worn open or closed.',
 ARRAY['Boxy fit, short sleeve','Full button-through placket','100% woven cotton, 160gsm','Curved hem'],
 ARRAY['Machine wash cold on a gentle cycle','Do not bleach or tumble dry','Warm iron on reverse'],
 '[{"name":"Deep Brown","hex":"#4A2C18","image":"/__l5e/assets-v1/b52cff00-09a7-42f5-96b6-011d4098736d/ile-shirt-brown.jpg"}]'::jsonb,
 ARRAY['S','M','L','XL','XXL'], 18, false, true, 2),
('ile-trousers', 'Ilè Trousers', 'LVS-ILE-TRS', 250, 'Trousers', 'A wide, easy trouser for everyday movement.', 'An elasticated drawcord trouser cut wide through the leg and cropped just above the ankle. Made in the same cotton as the Ilè Top so the two can be worn as a set.',
 ARRAY['Wide leg, cropped length','Elasticated waist with drawcord','100% woven cotton, 160gsm','Side seam pockets'],
 ARRAY['Machine wash cold on a gentle cycle','Do not bleach or tumble dry','Warm iron on reverse'],
 '[{"name":"Cream","hex":"#EFE9DE","image":"/__l5e/assets-v1/453943ce-3c8e-4c63-9d18-0768d4aa812a/ile-trousers-cream.jpg"},{"name":"Black","hex":"#12100E","image":"/__l5e/assets-v1/13c64826-7705-40a0-8f15-16230ee08106/ile-trousers-black.jpg"}]'::jsonb,
 ARRAY['S','M','L','XL','XXL'], 27, true, true, 3),
('blanc-hoodie', 'Blanc Hoodie', 'LVS-BLC-HD', 100, 'Essentials', 'Relaxed, comfortable, pre-loved.', 'A heavyweight pullover hood from our pre-loved basics category. Every piece is inspected by hand — expect light fading or wash wear, minor pilling and the occasional faint mark. We never sell items with major damage.',
 ARRAY['Oversized fit, kangaroo pocket','Brushed fleece back','Pre-loved: inspected and cleaned','Sold as-is — review photos before purchase'],
 ARRAY['Machine wash cold','Wash inside out','Do not tumble dry'],
 '[{"name":"Sand","hex":"#C3A98B","image":"/__l5e/assets-v1/ead7b931-ef08-4a75-aab2-85fe25c258d5/hoodie-tan.jpg","model":"/__l5e/assets-v1/e75fee9e-8330-4366-a5d8-e16275d63407/model-hoodie-tan.jpg"},{"name":"Sage","hex":"#8C9B80","image":"/__l5e/assets-v1/94dafe4a-ab9f-4322-8a21-52bdd8b9bce3/hoodie-sage.jpg","model":"/__l5e/assets-v1/a6661940-e687-47fc-8e84-c814948e1176/model-hoodie-sage.jpg"},{"name":"Heather Grey","hex":"#C9C9C9","image":"/__l5e/assets-v1/a9839294-8ed0-4085-8e97-a00a09406a6e/hoodie-grey.jpg","model":"/__l5e/assets-v1/6d8ad6e2-7a7d-4e1e-8961-467a1db0f71f/model-hoodie-grey.jpg"},{"name":"Cobalt","hex":"#1878B8","image":"/__l5e/assets-v1/73463bfb-81a8-4610-a20c-c04d5e2405e5/hoodie-blue.jpg","model":"/__l5e/assets-v1/1d02b39a-fa3c-46da-8f30-81efabdf0dbb/model-hoodie-blue.jpg"}]'::jsonb,
 ARRAY['M','L','XL'], 64, false, true, 4),
('blanc-zip-hoodie', 'Blanc Zip Hoodie', 'LVS-BLC-ZP', 100, 'Essentials', 'The zip-through, layered easily.', 'A full-zip hooded sweat from our pre-loved basics category. Cropped through the body with a relaxed sleeve. Inspected piece by piece, sold as it is.',
 ARRAY['Full-length zip, hooded','Relaxed body, ribbed cuffs and hem','Pre-loved: inspected and cleaned','Sold as-is — review photos before purchase'],
 ARRAY['Machine wash cold','Wash inside out','Do not tumble dry'],
 '[{"name":"Black","hex":"#151515","image":"/__l5e/assets-v1/06a26fb0-3d11-4ed3-a523-5d7dcb66cf14/zip-black.jpg","model":"/__l5e/assets-v1/ce775b7a-8928-45fd-a6db-9b37a76e819e/model-zip-black.jpg"},{"name":"Powder Blue","hex":"#A9C6E0","image":"/__l5e/assets-v1/6d17a967-5ef8-4aaa-af2f-fdde4372929f/zip-blue.jpg","model":"/__l5e/assets-v1/fb37ea0a-bf56-4749-89b9-8af331330f25/model-zip-blue.jpg"}]'::jsonb,
 ARRAY['M','L','XL'], 31, true, false, 5);

INSERT INTO public.journal_posts (slug, title, tag, excerpt, image, published_at, body) VALUES
('on-the-weight-of-cotton', 'On the weight of cotton', 'Cloth', 'Why we settled on a 160gsm woven rather than the heavier cloth everyone expects from a shirt.', '/__l5e/assets-v1/b52cff00-09a7-42f5-96b6-011d4098736d/ile-shirt-brown.jpg', '2025-03-04',
'Most shirting sold as premium in this market sits somewhere north of 200gsm. It photographs well. It holds a crease. It also traps heat, and in Accra that is not a small detail — it is the whole argument.

We spent the better part of a season sampling cloth. The heavier wovens looked serious on a hanger and behaved badly by eleven in the morning. The very light ones moved beautifully and went translucent under the sun. Somewhere in the middle, at 160gsm, we found a cotton that does both jobs: enough body to hold the dropped shoulder and the curved hem, enough openness to breathe through a full day.

It is a dry hand rather than a soft one. New, it has a faint crispness that reads as structure. After three or four washes it relaxes and starts to fall closer to the body, and that is the version of the garment we actually designed for. We finish the seams so it survives that softening rather than losing shape through it.

There is a quieter reason too. A mid-weight cloth takes dye evenly and consistently, which matters when you are producing in runs of a few hundred rather than a few thousand. The cream stays cream. The black does not drift brown after a season on a line in the sun.

Weight is not quality. Weight is a decision about where and how a thing will be worn.'),
('cutting-the-ile-trouser', 'Cutting the Ilè trouser', 'Studio', 'Four fittings, three rise adjustments and one long argument about the length of the crop.', '/__l5e/assets-v1/453943ce-3c8e-4c63-9d18-0768d4aa812a/ile-trousers-cream.jpg', '2025-02-11',
'The first sample was too polite. Wide enough to read as relaxed, narrow enough that it still looked like a trouser trying to behave. We cut it again.

The rise took three passes. Too low and the elasticated waist bunched under a tucked shirt; too high and the whole thing tipped into costume. We settled just above the natural waist, with a drawcord that lets the wearer make the final call. The waistband is faced rather than folded so it does not roll.

The crop was the argument. One side of the studio wanted a full break, the other wanted it sitting well clear of the ankle. We hung both on the same body for a week. The shorter length won, but only just, and only because it gives the leg somewhere to end — the fabric swings, then stops, and the shoe finishes the line.

Pockets are side seam, deep enough for a phone, bar-tacked at both ends because that is where trousers fail first. There is no back pocket. We tried one and it interrupted the fall of the cloth at exactly the point where the trouser is supposed to be doing its best work.

Made in the same cotton as the Ilè Top, deliberately, so the two can be worn as a set without anyone announcing that they are one.'),
('the-case-for-pre-loved', 'The case for pre-loved', 'Notes', 'A hooded sweat that has already been worn for two years is not a compromise. It is proof.', '/__l5e/assets-v1/6d8ad6e2-7a7d-4e1e-8961-467a1db0f71f/model-hoodie-grey.jpg', '2025-01-22',
'A new hoodie tells you what a factory intended. A two-year-old hoodie tells you what actually happened. The fleece has flattened where it was worn against a bag strap. The cuffs have loosened just enough to push up without fighting. The colour has moved half a shade toward something quieter.

That is the piece we want to sell you.

Every Blanc item is sourced, inspected by hand and cleaned before it is listed. We check the seams at the shoulder and the hood, the zip teeth end to end, the ribbing at the hem. Light fading, mild pilling and a faint mark are expected and priced in. Holes, broken hardware and heavy staining are not — those pieces do not make it to the site.

We photograph each item as it is, not as we wish it were. If a garment has a mark, it is in the photograph. Nothing is retouched out.

Pre-loved is not the cheap end of the range. It is a different proposition entirely: a garment that has already survived its first two years, offered at a price that reflects the wear rather than hiding it. Buying it keeps one more piece out of a landfill and puts something genuinely broken-in into your rotation on day one.

Timeless is not a description of a design. It is a description of how long a thing lasts.');