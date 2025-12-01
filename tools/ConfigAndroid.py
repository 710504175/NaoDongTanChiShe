import sys
import os
import shutil
import json
from Utils import *

cocos_creator_ver = sys.argv[1]

print("CocosCreator Version : " + cocos_creator_ver + "\n")

file_path = os.path.abspath(__file__)
dir_path = os.path.dirname(file_path).replace("\\file","")

#替换icon,并加入健康提示图片
srcAssets = dir_path +'\\mipmap-xhdpi'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\res\\mipmap-xhdpi'
copyFiles(srcAssets, desAssets)
print('替换icon路径::\n'+desAssets+'\n')
resAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\res'
if(os.path.exists(resAssets + '\\mipmap-hdpi')):
    deleteDir(resAssets + '\\mipmap-hdpi')
if(os.path.exists(resAssets + '\\mipmap-mdpi')):
    deleteDir(resAssets + '\\mipmap-mdpi')
if(os.path.exists(resAssets + '\\mipmap-xxhdpi')):
    deleteDir(resAssets + '\\mipmap-xxhdpi')

#删除__pycache__
shutil.rmtree(dir_path+'\\__pycache__')
print('删除__pycache__路径::\n'+desAssets+'\n')

#替换AppActivity
srcAssets = dir_path +'\\file\\AppActivity.java'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\app\\src\\org\\cocos2dx\\javascript\\AppActivity.java'
copyFile(srcAssets, desAssets)
print('替换AppActivity路径::\n'+desAssets+'\n')

#替换AndroidManifest
srcAssets = dir_path +'\\file\\AndroidManifest.xml'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\app\\AndroidManifest.xml'
copyFile(srcAssets, desAssets)
print('替换AndroidManifest路径::\n'+desAssets+'\n')

#替换游戏Gradle
srcAssets = dir_path +'\\file\\build.gradle'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\app\\build.gradle'
copyFile(srcAssets, desAssets)
print('替换AppGradle路径::\n'+desAssets+'\n')

#替换数字键盘文件
srcAssets = dir_path +'\\file\\JniImp.cpp'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\cocos2d-x\\cocos\\platform\\android\\jni\\JniImp.cpp'
copyFile(srcAssets, desAssets)
print('替换JniImp路径::\n'+desAssets+'\n')

srcAssets = dir_path +'\\file\\Cocos2dxGLSurfaceView.java'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\cocos2d-x\\cocos\\platform\\android\\java\\src\\org\\cocos2dx\\lib\\Cocos2dxGLSurfaceView.java'
copyFile(srcAssets, desAssets)
print('替换Cocos2dxGLSurfaceView路径::\n'+desAssets+'\n')

#替换Cocos2dxActivity文件(解决在Dexposed平台下闪退的问题)
srcAssets = dir_path +'\\file\\Cocos2dxActivity.java'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\cocos2d-x\\cocos\\platform\\android\\java\\src\\org\\cocos2dx\\lib\\Cocos2dxActivity.java'
copyFile(srcAssets, desAssets)
print('替换Cocos2dxActivity路径::\n'+desAssets+'\n')

#删除instantapp
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\instantapp'
shutil.rmtree(desAssets)
print('删除instantapp路径::\n'+desAssets+'\n')

#替换混淆文件
srcAssets = dir_path +'\\file\\proguard-rules.pro'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\app\\proguard-rules.pro'
copyFile(srcAssets, desAssets)
print('替换proguard-rules路径::\n'+desAssets+'\n')

#添加lib包
srcAssets = dir_path +'\\libs'
desAssets = dir_path.replace("tools","")+'build\\jsb-default\\frameworks\\cocos2d-x\\cocos\\platform\\android\\java\\libs'
copyFile(srcAssets, desAssets)
print('添加lib包路径::\n'+desAssets+'\n')

if cocos_creator_ver == "2.4.5":
    # 删除game
    desAssets = dir_path.replace("tools", "") + 'build\\jsb-default\\frameworks\\runtime-src\\proj.android-studio\\game'
    shutil.rmtree(desAssets)
    print('删除game路径::\n' + desAssets + '\n')



# E:\Siki\Cocos\tvBox_cc\build\jsb-default\frameworks\runtime-src\proj.android-studio\res
# E:\Siki\Cocos\tvBox_cc\build\jsb-default\frameworks\runtime-src\proj.android-studio\app\src\org\cocos2dx\javascript
# E:\Siki\Cocos\tvBox_cc\build\jsb-default\frameworks\cocos2d-x\cocos\platform\android\jni
# E:\Siki\Cocos\tvBox_cc\build\jsb-default\frameworks\cocos2d-x\cocos\platform\android\java\src\org\cocos2dx\lib
