using System;
using System.Drawing;
using System.Drawing.Imaging;

public class Program {
    public static void Main() {
        string inputPath = @"d:\August Websites\Motorcycle Service & Repair Shop\image\website-logo.png";
        string outputPath = @"d:\August Websites\Motorcycle Service & Repair Shop\image\transparent-logo.png";
        
        try {
            Bitmap bmp = new Bitmap(inputPath);
            bmp.MakeTransparent(Color.White);
            
            // Also make near-white transparent to be safe? 
            // MakeTransparent only does exact color match.
            // Let's do a manual loop for near-white.
            Bitmap outBmp = new Bitmap(bmp.Width, bmp.Height);
            for(int y = 0; y < bmp.Height; y++) {
                for(int x = 0; x < bmp.Width; x++) {
                    Color c = bmp.GetPixel(x, y);
                    if(c.R > 240 && c.G > 240 && c.B > 240) {
                        outBmp.SetPixel(x, y, Color.Transparent);
                    } else {
                        outBmp.SetPixel(x, y, c);
                    }
                }
            }
            
            outBmp.Save(outputPath, ImageFormat.Png);
            Console.WriteLine("Success");
        } catch(Exception e) {
            Console.WriteLine("Error: " + e.Message);
        }
    }
}
