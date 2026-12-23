-- =====================================================================
-- Sávio Gás — trava de região NO SERVIDOR (Supabase)
-- O que faz: impede gravar pedido (pela loja pública) com endereço
-- fora de Jaraguá do Sul/SC. Pedidos lançados pela equipe logada
-- como administrador NÃO são bloqueados.
--
-- COMO APLICAR (uma única vez):
--   1. Abra o Supabase do projeto > SQL Editor > New query.
--   2. Cole este arquivo inteiro e clique em Run.
--   3. Teste: faça um pedido pelo site com CEP de outra cidade
--      (deve ser recusado) e um com CEP de Jaraguá (deve passar).
--
-- PARA DESFAZER, rode no SQL Editor:
--   DROP TRIGGER IF EXISTS orders_area_before_insert ON public.orders;
--   DROP FUNCTION IF EXISTS public.bloqueia_fora_jaragua();
-- =====================================================================

CREATE OR REPLACE FUNCTION public.bloqueia_fora_jaragua()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_addr text := lower(coalesce(NEW.addr, ''));
BEGIN
  -- Equipe (administrador logado) pode lançar pedido de telefone/balcão
  -- para qualquer endereço. Se is_admin() não existir no seu projeto,
  -- troque esta linha pelo aviso ao suporte (ver LEIA-ME.md v4).
  IF public.is_admin() THEN
    RETURN NEW;
  END IF;

  -- Remove acentos para comparar: "Jaraguá" == "jaragua"
  v_addr := translate(v_addr,
    'áàâãäéèêëíìîïóòôõöúùûüç',
    'aaaaaeeeeiiiiooooouuuuc');

  IF v_addr NOT LIKE '%jaragua do sul%' THEN
    RAISE EXCEPTION 'Não entregamos nessa região (somente Jaraguá do Sul/SC)'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS orders_area_before_insert ON public.orders;

CREATE TRIGGER orders_area_before_insert
BEFORE INSERT ON public.orders
FOR EACH ROW EXECUTE FUNCTION public.bloqueia_fora_jaragua();

-- =====================================================================
-- Para liberar outra cidade no futuro (ex.: Guaramirim), troque a
-- condição acima por:
--   IF v_addr NOT LIKE '%jaragua do sul%' AND v_addr NOT LIKE '%guaramirim%' THEN
-- =====================================================================
