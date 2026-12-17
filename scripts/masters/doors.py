import bpy,bmesh,math,sys
from mathutils import Vector
argv=sys.argv[sys.argv.index('--')+1:]; mode=argv[0]; out=argv[1]; frames=argv[2]; samples=int(argv[3]); scale=float(argv[4]) if len(argv)>4 else 1
P='media/masters/'; C='.work/'
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def link(o): S.collection.objects.link(o); return o
def mat(name,color=(.8,.8,.8),rough=.5,metal=0,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12; return m,b
def noise(m,scale,detail=6): 
    n=m.node_tree.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; return n
def bump(m,b,src,strength,dist=.002):
    n=m.node_tree.nodes.new('ShaderNodeBump'); n.inputs['Strength'].default_value=strength; n.inputs['Distance'].default_value=dist; m.node_tree.links.new(src,n.inputs['Height']); m.node_tree.links.new(n.outputs[0],b.inputs['Normal']); return n
def obcoord(m,stretch=(1,1,1)):
    t=m.node_tree.nodes.new('ShaderNodeTexCoord'); mp=m.node_tree.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; m.node_tree.links.new(t.outputs['Object'],mp.inputs[0]); return mp.outputs[0]
LW,LH,T=1.0,2.72,.055
# ---------- paint, with their roses in it like an old, darkened painting
def paint(side):
    m,b=mat('paint'+side,(.048,.0045,.0085),.34,0,.45); nt=m.node_tree; L=nt.links
    n=noise(m,38); L.new(obcoord(m,(1,1,.12)),n.inputs['Vector']); bump(m,b,n.outputs['Fac'],.22,.0012)
    r=nt.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=.22; r.inputs['To Max'].default_value=.42; L.new(n.outputs['Fac'],r.inputs['Value']); L.new(r.outputs[0],b.inputs['Roughness'])
    tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sx.inputs[0]); cx=nt.nodes.new('ShaderNodeCombineXYZ')
    def mth(op,a,b_): 
        q=nt.nodes.new('ShaderNodeMath'); q.operation=op
        for i,v in enumerate((a,b_)):
            if isinstance(v,(int,float)): q.inputs[i].default_value=v
            else: L.new(v,q.inputs[i])
        return q.outputs[0]
    MW=1.12; MH=MW*4000/1500   # the painting's size on the leaf, anchored at the hinge
    x=sx.outputs['X']; u=mth('DIVIDE',x if side=='L' else mth('MULTIPLY',x,-1),MW); v=mth('DIVIDE',mth('ADD',sx.outputs['Z'],(.16 if side=='L' else -.52)),MH)
    L.new(u,cx.inputs[0]); L.new(v,cx.inputs[1]); im=nt.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(P+'textures/door-roses.png',check_existing=True); im.extension='CLIP'; L.new(cx.outputs[0],im.inputs[0])
    bw=nt.nodes.new('ShaderNodeRGBToBW'); L.new(im.outputs['Color'],bw.inputs[0]); hs=nt.nodes.new('ShaderNodeValToRGB'); L.new(bw.outputs[0],hs.inputs[0]); cr_=hs.color_ramp
    cr_.elements[0].position=.02; cr_.elements[0].color=(.022,.0022,.0045,1); cr_.elements[1].position=.95; cr_.elements[1].color=(.140,.040,.036,1); m_=cr_.elements.new(.35); m_.color=(.064,.0095,.0135,1)
    fade=nt.nodes.new('ShaderNodeMapRange'); fade.interpolation_type='SMOOTHSTEP'; fade.inputs['From Min'].default_value=.92; fade.inputs['From Max'].default_value=.18; L.new(u,fade.inputs['Value'])
    mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(mth('MULTIPLY',im.outputs['Alpha'],mth('MULTIPLY',fade.outputs[0],.80)),mx.inputs['Factor']); mx.inputs[6].default_value=(.048,.0045,.0085,1); L.new(hs.outputs[0],mx.inputs[7]); L.new(mx.outputs[2],b.inputs['Base Color']); return m
brass,bb=mat('brass',(.70,.48,.22),.28,1); n=noise(brass,60); brass.node_tree.links.new(obcoord(brass),n.inputs['Vector']); rr=brass.node_tree.nodes.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value=.18; rr.inputs['To Max'].default_value=.42; brass.node_tree.links.new(n.outputs['Fac'],rr.inputs['Value']); brass.node_tree.links.new(rr.outputs[0],bb.inputs['Roughness'])
stone,sb=mat('stone',(.115,.098,.085),.85); n=noise(stone,3.2,15); n.inputs['Roughness'].default_value=.72; stone.node_tree.links.new(obcoord(stone),n.inputs['Vector']); n2=noise(stone,55,8); stone.node_tree.links.new(obcoord(stone),n2.inputs['Vector']); bump(stone,sb,n2.outputs['Fac'],.55,.004); cr=stone.node_tree.nodes.new('ShaderNodeMapRange'); cr.inputs['To Min'].default_value=.070; cr.inputs['To Max'].default_value=.135; stone.node_tree.links.new(n.outputs['Fac'],cr.inputs['Value']); cc=stone.node_tree.nodes.new('ShaderNodeCombineColor'); 
for i,k in enumerate((1,.86,.74)):
    q=stone.node_tree.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=k; stone.node_tree.links.new(cr.outputs[0],q.inputs[0]); stone.node_tree.links.new(q.outputs[0],cc.inputs[i])
stone.node_tree.links.new(cc.outputs[0],sb.inputs['Base Color'])
dark,_=mat('dark',(.020,.006,.007),.7)
def box(name,x0,x1,y0,y1,z0,z1,m,bev=.004,parent=None):
    me=bpy.data.meshes.new(name); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new(name,me)); o.scale=(x1-x0,y1-y0,z1-z0); o.location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2); me.materials.append(m)
    bpy.context.view_layer.update(); me.transform(o.matrix_basis); o.matrix_basis.identity()
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; b.limit_method='ANGLE'
    if parent: o.parent=parent
    return o
# a panel: nested rectangles, each a step of the moulding. y- is towards the street
PROFILE=[(0,0),(.004,.010),(.012,.013),(.020,.010),(.026,0),(.030,-.016),(.040,-.022),(.052,-.022),(.056,-.019),(.100,-.004),(.106,-.002)]
def panel(x0,x1,z0,z1,m,parent):
    bm=bmesh.new(); rings=[]
    for d,h in PROFILE: rings.append([bm.verts.new((x,-T/2-h,z)) for x,z in ((x0+d,z0+d),(x1-d,z0+d),(x1-d,z1-d),(x0+d,z1-d))])
    for a,b in zip(rings,rings[1:]):
        for i in range(4): bm.faces.new((a[i],a[(i+1)%4],b[(i+1)%4],b[i]))
    bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('panel'); bm.to_mesh(me); bm.free(); me.materials.append(m); o=link(bpy.data.objects.new('panel',me)); o.parent=parent
    b=o.modifiers.new('b','BEVEL'); b.width=.0016; b.segments=2; return o
def letters(file,parent,left,right,zc,width):
    before=set(bpy.data.objects); bpy.ops.import_curve.svg(filepath=C+file); new=[o for o in bpy.data.objects if o not in before and o.type=='CURVE']; bpy.context.view_layer.update()
    k=None; xs=[(o.matrix_world@Vector(c)) for o in new for c in o.bound_box]; a=min(v.x for v in xs); b=max(v.x for v in xs); lo=min(v.y for v in xs); hi=max(v.y for v in xs); s=width/(b-a)
    for o in new:
        c=o.data; c.dimensions='2D'; c.fill_mode='BOTH'; c.materials.clear(); c.materials.append(brass); c.extrude=.0045/(s*o.scale.x); c.bevel_depth=.0012/(s*o.scale.x); c.bevel_resolution=2
        M=o.matrix_world.copy(); o.parent=None
        from mathutils import Matrix
        T1=Matrix.Translation((-a,-(lo+hi)/2 if file=='x' else 0,0)); o.matrix_world=Matrix.Translation((left,-T/2-.012,zc))@Matrix.Rotation(math.pi/2,4,'X')@Matrix.Scale(s,4)@T1@M
        o.parent=parent
    return s,(hi-lo)*s
def leaf(side):
    sg=1 if side=='L' else -1; e=link(bpy.data.objects.new('hinge'+side,None)); e.location=(-LW*sg,0,0); m=paint(side); X=lambda v:v*sg
    def bx(x0,x1,z0,z1,d=0,y1=T/2): a,b=sorted((X(x0),X(x1))); return box('rail',a,b,-T/2-d,y1,z0,z1,m,.003,e)
    st=.115
    bx(0,LW-.002,0,LH,-.012)                   # core
    bx(0,st,0,LH); bx(LW-st,LW-.002,0,LH)       # stiles
    R=[(0,.24),(.86,.975),(1.335,1.715),(LH-.13,LH)]
    for a,b in R: bx(st-.002,LW-st+.002,a,b)
    for (a,b),(c,d) in zip(R,R[1:]): x0,x1=sorted((X(st),X(LW-st))); panel(x0,x1,b,c,m,e)
    # the rail the name sits on runs the full width of the leaf
    bx(0,LW-.002,1.335,1.715,.006)
    if side=='R': box('astragal',-LW-.018,-LW+.020,-T/2-.016,-T/2,0,LH,m,.007,e)
    # long brass pull
    h=X(LW-.062); z0,z1=.55,1.20
    bpy.ops.mesh.primitive_cylinder_add(radius=.0115,depth=z1-z0,vertices=40,location=(h,-T/2-.058,(z0+z1)/2)); o=bpy.context.object; o.data.materials.append(brass); o.parent=e; bpy.ops.object.shade_smooth()
    for z in (z0,z1):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.017,location=(h,-T/2-.058,z)); o=bpy.context.object; o.data.materials.append(brass); o.parent=e; bpy.ops.object.shade_smooth()
    for z in (z0+.07,z1-.07):
        bpy.ops.mesh.primitive_cylinder_add(radius=.008,depth=.056,vertices=24,location=(h,-T/2-.03,z),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(brass); o.parent=e
        bpy.ops.mesh.primitive_cylinder_add(radius=.021,depth=.008,vertices=40,location=(h,-T/2-.004,z),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(brass); o.parent=e
    return e
hl,hr=leaf('L'),leaf('R')
# the name: BROC'N ends and Broll begins at the meeting of the doors
import re
SV=.00108
letters('left.svg',hl,LW-.045-.715,0,1.425,.715); letters('right.svg',hr,-LW+.052,0,1.392,.815)
# ---------- the street front
J=.20
for sx in (-1,1):
    a,b=sorted((sx*(LW+.004),sx*(LW+J))); box('jamb',a,b,-.20,.12,-.1,LH+.004,stone,.008)
    a,b=sorted((sx*(LW+J*.55),sx*(LW+J+.05))); box('jamb2',a,b,-.26,-.10,-.1,LH+.004,stone,.014)
box('lintel',-LW-J-.05,LW+J+.05,-.22,.12,LH+.004,LH+.30,stone,.010); box('cornice',-LW-J-.16,LW+J+.16,-.34,.12,LH+.30,LH+.40,stone,.018); box('cornice2',-LW-J-.10,LW+J+.10,-.28,.12,LH+.25,LH+.302,stone,.012)
wall,wb=mat('wall',(.030,.024,.021),.92); wn=noise(wall,5,14); wall.node_tree.links.new(obcoord(wall),wn.inputs['Vector']); bump(wall,wb,wn.outputs['Fac'],.75,.016); wr=wall.node_tree.nodes.new('ShaderNodeMapRange'); wr.inputs['To Min'].default_value=.016; wr.inputs['To Max'].default_value=.038; wall.node_tree.links.new(wn.outputs['Fac'],wr.inputs['Value']); wc=wall.node_tree.nodes.new('ShaderNodeCombineColor')
for i,k in enumerate((1,.80,.70)):
    q=wall.node_tree.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=k; wall.node_tree.links.new(wr.outputs[0],q.inputs[0]); wall.node_tree.links.new(q.outputs[0],wc.inputs[i])
wall.node_tree.links.new(wc.outputs[0],wb.inputs['Base Color'])
for sx in (-1,1): a,b=sorted((sx*(LW+J+.03),sx*4)); box('wall',a,b,-.06,.12,-.1,4.2,wall,0)
box('wallT',-4,4,-.06,.12,LH+.38,4.2,wall,0); box('step',-LW-J-.1,LW+J+.1,-.46,.12,-.13,-.004,stone,.012)
gnd,gb=mat('ground',(.02,.018,.017),.5); gn=noise(gnd,14); bump(gnd,gb,gn.outputs['Fac'],.5,.02); box('ground',-5,5,-7,-.4,-.4,-.13,gnd,0)
# ---------- inside: a dark hall, and the real dining room at the end of it
HD=2.2
for sx in (-1,1): a,b=sorted((sx*1.32,sx*1.4)); box('hall',a,b,.12,HD,-.1,3.2,dark,0)
floor,fb=mat('floor',(.030,.015,.009),.38); box('floor',-1.4,1.4,.1,HD,-.1,-.004,floor,0); box('ceil',-1.4,1.4,.12,HD,2.95,3.2,dark,0)
for sx in (-1,1): a,b=sorted((sx*1.44,sx*1.62)); box('hallend',a,b,HD-.05,HD+1.04,-.6,3.8,dark,0)   # the hall runs on to the room, so nothing shows past its end
rm=bpy.data.materials.new('room'); rm.use_nodes=True; nt=rm.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(P+'photos/flower-wall.jpg'); o_=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(t.outputs[0],e.inputs[0]); e.inputs[1].default_value=.85; nt.links.new(e.outputs[0],o_.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,HD+1.0,1.50),rotation=(math.pi/2,0,0)); rp=bpy.context.object; RW=4.1 if mode=='tall' else 2.95; rp.scale=(RW,RW*4/3,1); rp.location.z=1.657 if mode=='wide' else 1.5; rp.data.materials.append(rm)
# ---------- light: a street lamp high on the left, dusk, and warmth from inside
def area(loc,rot,size,power,col,name='a'):
    l=bpy.data.lights.new(name,'AREA'); l.energy=power; l.size=size; l.color=col; o=link(bpy.data.objects.new(name,l)); o.location=loc; o.rotation_euler=rot; return o
area((-2.3,-2.6,3.5),(math.radians(48),0,math.radians(-40)),.5,215,(1,.76,.50)); area((3.2,-3.0,2.6),(math.radians(62),0,math.radians(46)),1.6,22,(1,.80,.64)); area((0,-4.5,1.2),(math.radians(88),0,0),2.4,9,(1,.82,.66)); area((0,-2.2,3.1),(math.radians(38),0,0),1.9,30,(1,.80,.58))
ins=area((0,1.3,2.5),(math.radians(-38),0,0),.8,34,(1,.70,.42),'inside')
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.012,.013,.022,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
# ---------- camera and movement
cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); S.camera=co; co.rotation_euler=(math.pi/2,0,0); cam.sensor_fit='HORIZONTAL'
K=2.5; N=155; S.frame_start=1; S.frame_end=N; S.render.fps=60
if mode=='wide': S.render.resolution_x,S.render.resolution_y=1600,900; cam.lens=40; y0,y1,z0,z1=-3.95,.55,1.47,1.50
elif mode=='close': S.render.resolution_x,S.render.resolution_y=1120,960; cam.lens=50; y0,y1,z0,z1=-3.55,-3.55,1.36,1.36
else: S.render.resolution_x,S.render.resolution_y=720,1440; cam.lens=40; y0,y1,z0,z1=-2.75,.62,1.40,1.50
S.render.resolution_percentage=int(100*scale)
ease=lambda t:0 if t<0 else 1 if t>1 else t*t*t*(t*(6*t-15)+10)
for f in range(1,N+1):
    a=ease((f/K-4)/41); hl.rotation_euler.z=math.radians(86*a); hr.rotation_euler.z=-math.radians(86*a); hl.keyframe_insert('rotation_euler',frame=f); hr.keyframe_insert('rotation_euler',frame=f)
    c=ease((f/K-10)/52); co.location=(0,y0+(y1-y0)*c,z0+(z1-z0)*c); co.keyframe_insert('location',frame=f)
    e.inputs[1].default_value=.30+.62*ease((f/K-5)/36); e.inputs[1].keyframe_insert('default_value',frame=f)
if len(argv)>5 and argv[5]=='gpu':
    S.render.engine='BLENDER_EEVEE_NEXT'; E=S.eevee; E.taa_render_samples=samples; E.use_raytracing=True; E.ray_tracing_method='SCREEN'; E.ray_tracing_options.resolution_scale='1'; E.use_shadows=True; E.shadow_ray_count=2; E.shadow_step_count=8; E.shadow_resolution_scale=1; E.use_fast_gi=True; E.fast_gi_method='GLOBAL_ILLUMINATION'
    for l in bpy.data.lights: l.use_shadow=True; l.shadow_maximum_resolution=.0008
    S.render.use_motion_blur=False
else:
    S.render.engine='CYCLES'; S.cycles.samples=samples; S.cycles.use_denoising=samples<200; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=6; S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.04 if samples<200 else .012; S.render.use_motion_blur=False; S.render.use_persistent_data=True
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.55; S.render.image_settings.file_format='PNG'; S.render.threads_mode='FIXED'; S.render.threads=14
for f in ([int(x) for x in frames.split(',')] if '-' not in frames else range(*[int(x)+i for i,x in enumerate(frames.split('-'))])):
    S.frame_set(f); S.render.filepath=f'{out}{f:03d}.png'; bpy.ops.render.render(write_still=True)
